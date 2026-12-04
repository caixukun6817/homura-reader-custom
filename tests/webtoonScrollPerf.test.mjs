import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';
import { parse, compileScript } from '@vue/compiler-sfc';
import { transform } from 'esbuild';

const { window } = new JSDOM('<div id="app"></div>', { url: 'http://localhost/' });
Object.assign(globalThis, {
  window, document: window.document, Element: window.Element,
  HTMLElement: window.HTMLElement, SVGElement: window.SVGElement,
  getComputedStyle: window.getComputedStyle.bind(window),
  ResizeObserver: class { observe() {} disconnect() {} },
  IntersectionObserver: class { observe() {} disconnect() {} unobserve() {} },
  requestAnimationFrame: callback => setTimeout(() => callback(0), 0),
  cancelAnimationFrame: handle => clearTimeout(handle)
});

// 记录释放与解码调用。
const stats = { releasedUrls: 0, decoded: 0, releasedAt: [] };
globalThis.__webtoonStats = stats;

const { createApp, reactive, nextTick, h } = await import('vue');
const require = createRequire(import.meta.url);
const source = await readFile(new URL('../src/components/WebtoonView.vue', import.meta.url), 'utf8');
const { descriptor } = parse(source);
let compiled = compileScript(descriptor, { id: 'webtoon-perf-test', inlineTemplate: true }).content;
compiled = compiled.replace(/import .* from ['"]([^'"]+)['"];?/g, (line, specifier) => {
  if (specifier === 'vue') return line.replace(specifier, pathToFileURL(require.resolve('vue')).href);
  if (specifier.endsWith('/reader.ts')) return 'const useReaderStore = () => globalThis.webtoonTestReader;';
  if (specifier.endsWith('/pagination.ts')) {
    return 'const decodePageImage = async (imgEl, pageObj) => {'
      + ' const s = globalThis.__webtoonStats;'
      + ' if (s.blockAll) return new Promise(() => {});'
      + ' s.decoded++;'
      + ' if (s.onlyTarget != null) {'
      + '   const idx = Number(imgEl?.getAttribute?.("data-lazy-index"));'
      + '   if (idx !== s.onlyTarget) return new Promise(() => {});'
      + ' }'
      + ' return true; };'
      + ' const releaseDistantPageUrls = (book, index, radius) => {'
      + ' globalThis.__webtoonStats.releasedUrls++;'
      + ' globalThis.__webtoonStats.releasedAt.push({ index, radius }); };';
  }
  if (specifier.endsWith('/runtimeLogs.ts')) return 'const logRuntimeOperation = () => {};';
  if (specifier.endsWith('/useI18n.ts')) return 'const useI18n = () => ({ t: value => value });';
  if (specifier.endsWith('/ReaderFooter.vue')) return 'const ReaderFooter = { render: () => null };';
  if (specifier.startsWith('../')) return line.replace(specifier, new URL('../src/components/' + specifier, import.meta.url).href);
  return line;
});
const { code } = await transform(compiled, { loader: 'ts', format: 'esm', target: 'esnext' });
const { default: WebtoonView } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

const PAGE_HEIGHT = 800;
// jsdom 没有布局：按页面在滚动容器中的顺序给出位置（原版模板不带页码属性）。
function pageIndex(el) {
  const list = el?.closest?.('[data-reader-scroll]')?.querySelectorAll('.webtoon-page');
  return list ? [...list].indexOf(el) : -1;
}
window.HTMLElement.prototype.getBoundingClientRect = function () {
  const index = pageIndex(this);
  if (index >= 0) return { top: index * PAGE_HEIGHT, bottom: (index + 1) * PAGE_HEIGHT, height: PAGE_HEIGHT };
  return { top: 0, bottom: 0, height: 0 };
};
window.HTMLElement.prototype.scrollTo = function (options) { this.scrollTop = options.top; };
window.HTMLElement.prototype.scrollIntoView = function () {
  const index = pageIndex(this);
  const scroller = this.closest('[data-reader-scroll]');
  if (index >= 0 && scroller) scroller.scrollTop = index * PAGE_HEIGHT;
};
Object.defineProperty(window.HTMLElement.prototype, 'clientHeight', { get: () => 800, configurable: true });
Object.defineProperty(window.HTMLElement.prototype, 'clientWidth', { get: () => 390, configurable: true });
Object.defineProperty(window.HTMLElement.prototype, 'scrollHeight', { get: () => 69 * PAGE_HEIGHT, configurable: true });
Object.defineProperty(window.HTMLElement.prototype, 'offsetParent', { get: () => null, configurable: true });
Object.defineProperty(window.HTMLElement.prototype, 'offsetTop', {
  get() { const index = pageIndex(this); return index >= 0 ? index * PAGE_HEIGHT : 0; },
  configurable: true
});

function mountManga({ index = 0, opening = false, onFirstFrame } = {}) {
  globalThis.webtoonTestReader = reactive({
    currentBook: { id: 'manga-x', type: 'manga' },
    currentIndex: index,
    layoutConfig: { direction: 'vertical', webtoonFit: 'medium' },
    activePages: Array.from({ length: 69 }, (_, i) => ({
      pageNumber: i + 1, imageWidth: 960, imageHeight: 4011, itemRef: { url: 'blob:' + i }
    })),
    webtoonBounds: { atStart: true, atEnd: false },
    touchProgress() {}
  });
  return createApp({ render: () => h(WebtoonView, { opening, onFirstFrame }) });
}

test('长条漫全部页面都挂载，靠 content-visibility 跳过屏外绘制', async () => {
  const app = mountManga();
  app.mount('#app');
  try {
    await nextTick();
    const pages = document.querySelectorAll('.webtoon-page');
    assert.equal(pages.length, 69, '页面结构保持完整，由浏览器决定渲染哪些');
    // 每页都有真实 DOM 节点，尺寸由行内 aspect-ratio 决定
    assert.ok(pages[8] instanceof window.HTMLElement);
    // 不应引入额外的占位块：这是窗口化方案的产物，已回退
    assert.equal(document.querySelectorAll('.webtoon-spacer').length, 0);
  } finally { app.unmount(); delete globalThis.webtoonTestReader; }
});

test('带进度重新进入时首帧事件一定会发出，加载页不会一直转', async () => {
  const frames = [];
  const app = mountManga({ index: 45, opening: true, onFirstFrame: (book, ready) => frames.push({ ready }) });
  app.mount('#app');
  try {
    await nextTick();
    await new Promise(resolve => setTimeout(resolve, 300));
    assert.ok(frames.length > 0, 'opening 模式下必须发出 first-frame，否则加载页会停在进度条');
  } finally { app.unmount(); delete globalThis.webtoonTestReader; }
});

test('带进度重新进入会发起解码并保持真实页码', async () => {
  const before = stats.decoded;
  const reader = mountManga({ index: 30 });
  const app = reader && createApp;
  const mounted = mountManga({ index: 30 });
  mounted.mount('#app');
  try {
    await nextTick();
    await new Promise(resolve => setTimeout(resolve, 200));
    assert.ok(stats.decoded > before, '恢复后应发起解码');
    const nodes = [...document.querySelectorAll('.webtoon-page')];
    assert.equal(nodes.length, 69);
    // 全部页面都在，恢复进度不会因为找不到目标页而失败
    assert.ok(nodes.some((el, i) => i === 30));
  } finally { mounted.unmount(); delete globalThis.webtoonTestReader; }
});

test('图片保留半径在合理区间：既能复用又不会吃爆内存', () => {
  const match = /WEBTOON_URL_RETAIN_RADIUS\s*=\s*(\d+)/.exec(source);
  assert.ok(match, '组件应声明 URL 保留半径常量');
  const radius = Number(match[1]);
  // 长图一页按显示尺寸解码也有约 2.4MB：半径过大（曾用 14）会让常驻内存到几百 MB，
  // 滑到深处再重进直接卡死；过小则来回滑动反复解压。
  assert.ok(radius >= 4, `半径过小会导致反复重新解码，实际 ${radius}`);
  assert.ok(radius <= 10, `半径过大可能吃爆内存，实际 ${radius}（17 页约 40MB 是安全上限）`);
});

test('条漫图片不带原图尺寸属性，避免浏览器按原图分辨率解码', async () => {
  await Promise.resolve();
  // 960x4011 按原图解码是 14.7MB/页，按显示尺寸只有 2.4MB：差了 6 倍，
  // 直接把 width/height 属性写成就等于强制高分辨率解码。
  assert.ok(!/:width="p\.imageWidth/.test(source), '不应把原图宽度写到 img 属性上');
  assert.ok(!/:height="p\.imageHeight/.test(source), '不应把原图高度写到 img 属性上');
});

test('切换章节后重新解码新章节的页，不会停在空白', async () => {
  const before = stats.decoded;
  const app = mountManga({ index: 0 });
  app.mount('#app');
  try {
    await nextTick();
    await new Promise(resolve => setTimeout(resolve, 120));
    const afterOpen = stats.decoded;
    assert.ok(afterOpen > before, '打开时应解码');

    // 模拟切章：整批换成另一批页（索引从 0 重新开始，Vue 会复用 DOM 节点）
    globalThis.webtoonTestReader.activePages = Array.from({ length: 40 }, (_, i) => ({
      pageNumber: i + 1, imageWidth: 960, imageHeight: 4011, itemRef: { url: 'blob:ch2-' + i }
    }));
    globalThis.webtoonTestReader.currentIndex = 0;
    await nextTick();
    await new Promise(resolve => setTimeout(resolve, 150));

    assert.ok(stats.decoded > afterOpen, '切章后必须重新解码，否则新章节一片空白');
    assert.equal(document.querySelectorAll('.webtoon-page').length, 40, '渲染的是新章节的页数');
    // 复用节点上的旧图必须被清掉，否则会显示上一章的内容
    const imgs = [...document.querySelectorAll('.manga-page-img')];
    assert.ok(imgs.every(img => !img.getAttribute('data-current-src') || img.getAttribute('src')),
      '残留的旧 src 会造成错页');
  } finally { app.unmount(); delete globalThis.webtoonTestReader; }
});

test('屏外页占位高度按图片真实比例估算，避免恢复进度时滚动位置偏移', async () => {
  const app = mountManga({ index: 0 });
  app.mount('#app');
  try {
    await nextTick();
    const page = document.querySelector('.webtoon-page');
    const raw = page.style.containIntrinsicSize || page.style.getPropertyValue('contain-intrinsic-size');
    assert.ok(raw, '每页都应下发 contain-intrinsic-size 占位');
    const value = Number(/auto\s+(\d+(?:\.\d+)?)px/.exec(raw)?.[1]);
    // 960x4011 的长图在 390 宽下约 1629px；固定 800px 会让整卷高度只有一半。
    assert.ok(value > 1400 && value < 1900, `占位高度应接近真实渲染高度，实际 ${value}px`);
  } finally { app.unmount(); delete globalThis.webtoonTestReader; }
});

test('普通幅面的页按其自身比例估算，不会沿用长图高度', async () => {
  globalThis.webtoonTestReader = reactive({
    currentBook: { id: 'manga-mixed', type: 'manga' },
    currentIndex: 0,
    layoutConfig: { direction: 'vertical', webtoonFit: 'medium' },
    activePages: [
      { pageNumber: 1, imageWidth: 960, imageHeight: 667, itemRef: { url: 'blob:a' } },
      { pageNumber: 2, imageWidth: 960, imageHeight: 4011, itemRef: { url: 'blob:b' } }
    ],
    webtoonBounds: { atStart: true, atEnd: false },
    touchProgress() {}
  });
  const app = createApp({ render: () => h(WebtoonView, { opening: false }) });
  app.mount('#app');
  try {
    await nextTick();
    const pages = document.querySelectorAll('.webtoon-page');
    const heightOf = el => Number(/auto\s+(\d+(?:\.\d+)?)px/.exec(el.style.containIntrinsicSize || '')?.[1] || 0);
    const short = heightOf(pages[0]);
    const tall = heightOf(pages[1]);
    assert.ok(short > 0 && tall > 0);
    // 667 高与 4011 高相差约 6 倍，占位也应体现这个差异
    assert.ok(tall > short * 4, `长图占位应远大于普通页：${short} vs ${tall}`);
  } finally { app.unmount(); delete globalThis.webtoonTestReader; }
});

test('测量页面位置时不读 DOM 布局属性，避免长条漫强制同步布局卡死主线程', async () => {
  // 记录 offsetTop / getBoundingClientRect 的读取次数：旧实现逐页读 offsetTop，
  // 每读一次都强制同步布局，几百页长图足以把恢复流程堵死。
  let layoutReads = 0;
  const originalOffsetTop = Object.getOwnPropertyDescriptor(window.HTMLElement.prototype, 'offsetTop');
  Object.defineProperty(window.HTMLElement.prototype, 'offsetTop', {
    get() { layoutReads++; return 0; },
    configurable: true
  });
  try {
    const app = mountManga({ index: 0 });
    app.mount('#app');
    await nextTick();
    await new Promise(resolve => setTimeout(resolve, 120));
    app.unmount();
    // 允许极少量读取（挂载期可能有），但不应与页数同量级
    assert.ok(layoutReads < 20, `测量不该逐页读 offsetTop，实际读取 ${layoutReads} 次`);
  } finally {
    if (originalOffsetTop) Object.defineProperty(window.HTMLElement.prototype, 'offsetTop', originalOffsetTop);
    delete globalThis.webtoonTestReader;
  }
});

test('恢复进度时按计算偏移直接定位，不调用 scrollIntoView', async () => {
  let scrollIntoViewCalls = 0;
  const original = window.HTMLElement.prototype.scrollIntoView;
  window.HTMLElement.prototype.scrollIntoView = function () { scrollIntoViewCalls++; };
  try {
    const app = mountManga({ index: 30 });
    app.mount('#app');
    await nextTick();
    await new Promise(resolve => setTimeout(resolve, 150));
    app.unmount();
    assert.equal(scrollIntoViewCalls, 0, '定位应使用计算偏移，避免整卷重新布局');
  } finally {
    window.HTMLElement.prototype.scrollIntoView = original;
    delete globalThis.webtoonTestReader;
  }
});

test('目标页就绪就进入，不等可见范围内每一页都加载完', async () => {
  // 只让目标页解码成功，其余页永远不给结果（模拟被跳过 / 卡住的页）。
  globalThis.__webtoonStats.onlyTarget = 2;
  const frames = [];
  const app = mountManga({ index: 2, opening: true, onFirstFrame: (book, ready) => frames.push({ ready }) });
  app.mount('#app');
  try {
    await nextTick();
    await new Promise(resolve => setTimeout(resolve, 300));
    // jsdom 没有真实图片解码，ready 恒为 false；这里只验证「不会一直不返回」。
    assert.ok(frames.length > 0, '目标页就绪后应立刻进入，不能等其余可见页');
    // 源码层面确认首帧判定不再依赖可见范围：只要它引用 getMangaVisibleRange，
    // 就有「某页永远不就绪 -> 既不成功也不失败 -> 无限等待」的风险。
    const fn = /function checkOpeningMangaFrame[\s\S]*?\n}/.exec(source);
    assert.ok(fn, '应存在首帧判定函数');
    assert.ok(!/getMangaVisibleRange/.test(fn[0]),
      '首帧判定不应再依赖可见范围，否则单页异常就会卡住加载条');
  } finally {
    globalThis.__webtoonStats.onlyTarget = null;
    app.unmount();
    delete globalThis.webtoonTestReader;
  }
});

test('首帧迟迟不来时有超时兜底，不会永远停在加载条', async () => {
  globalThis.__webtoonStats.blockAll = true;
  const frames = [];
  const app = mountManga({ index: 5, opening: true, onFirstFrame: (book, ready) => frames.push({ ready }) });
  app.mount('#app');
  try {
    await nextTick();
    await new Promise(resolve => setTimeout(resolve, 300));
    assert.equal(frames.length, 0, '解码未完成前不应上报');
    // 组件内兜底是 8 秒；这里直接校验常量存在且不大于 10 秒
    const match = /OPENING_FALLBACK_MS\s*=\s*(\d+)/.exec(source);
    assert.ok(match, '组件应声明首帧兜底超时');
    const ms = Number(match[1]);
    assert.ok(ms > 0 && ms <= 10000, `兜底超时应不大于 10 秒，实际 ${ms}`);
  } finally {
    globalThis.__webtoonStats.blockAll = false;
    app.unmount();
    delete globalThis.webtoonTestReader;
  }
});

test('滚出较远位置时只释放一次远处图片', async () => {
  const before = stats.releasedUrls;
  const app = mountManga({ index: 0 });
  app.mount('#app');
  try {
    await nextTick();
    const root = document.querySelector('[data-reader-scroll]');
    // 移动超过保留半径，触发一次释放
    Object.defineProperty(root, 'scrollTop', { value: 30 * PAGE_HEIGHT, writable: true, configurable: true });
    root.dispatchEvent(new window.Event('scroll'));
    await new Promise(resolve => setTimeout(resolve, 120));
    assert.ok(stats.releasedUrls > before, '离开较远后应释放远处页占用的内存');
  } finally { app.unmount(); delete globalThis.webtoonTestReader; }
});

test('图片高度只由自身比例决定，不在容器上再设 aspect-ratio', async () => {
  const app = mountManga();
  app.mount('#app');
  try {
    await nextTick();
    const pages = document.querySelectorAll('.webtoon-page');
    // 容器定高 + 图片 h-full 是两套高度：屏宽 ÷ 比例 的小数在容器上被取整，
    // 图片又按真实比例落位，每页之间就会漏出半像素底色，整卷看是一条细缝。
    for (const page of pages) {
      assert.equal(
        page.style.getPropertyValue('aspect-ratio'),
        '',
        '页面容器不应再设 aspect-ratio，高度交给图片'
      );
    }
    // 图片必须按自身比例撑开，不能 h-full 填一个取整后的容器。
    const img = pages[0].querySelector('.manga-page-img');
    assert.match(img.getAttribute('class') || '', /\bh-auto\b/);
    assert.doesNotMatch(img.getAttribute('class') || '', /\bh-full\b/);
  } finally { app.unmount(); delete globalThis.webtoonTestReader; }
});

test('未解码的页也要靠图片自身 aspect-ratio 撑住高度，不能塌成 0', async () => {
  const app = mountManga();
  app.mount('#app');
  try {
    await nextTick();
    const pages = document.querySelectorAll('.webtoon-page');
    // 容器不再定高：如果图片上也没有比例，未解码的页高度就是 0，
    // 整卷高度塌陷，可见范围算错，图片要等用户手动点才补。
    for (const page of pages) {
      const img = page.querySelector('.manga-page-img');
      const ratio = img.style.getPropertyValue('aspect-ratio') || img.style.aspectRatio;
      assert.ok(ratio, '图片必须带 aspect-ratio，未解码时才能占住高度');
      assert.match(String(ratio).replace(/\s+/g, ''), /^\d+\/\d+$/, `比例格式应可解析，实际 ${ratio}`);
    }
    // 图片仍由自身比例决定高度，不回到 h-full 填容器。
    const classOf = img => img.getAttribute('class') || '';
    assert.match(classOf(pages[0].querySelector('.manga-page-img')), /\bh-auto\b/);
  } finally { app.unmount(); delete globalThis.webtoonTestReader; }
});
