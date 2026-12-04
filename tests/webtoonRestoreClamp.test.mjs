import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';
import { parse, compileScript } from '@vue/compiler-sfc';
import { transform } from 'esbuild';

/* 回归：重新进入条漫时，图片还没解码，整卷高度只够一屏。
   此时把 scrollTop 设到目标页会被浏览器夹在未来才长出来的高度里，
   一次定位会停在顶部，用户看到「进去后载入完又回到最顶上」。
   正确行为是记住目标页、随解码撑高持续重推，直到真正落位。 */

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

const PAGES = 40;
const PAGE_HEIGHT = 1000;
const VIEWPORT = 800;
// 整卷高度由「已解码到第几页」决定：模拟真实浏览器里屏外页尚无真实高度。
let decodedThrough = 0;

const { createApp, reactive, nextTick } = await import('vue');
const require = createRequire(import.meta.url);
const source = await readFile(new URL('../src/components/WebtoonView.vue', import.meta.url), 'utf8');
const { descriptor } = parse(source);
let compiled = compileScript(descriptor, { id: 'webtoon-restore-clamp-test', inlineTemplate: true }).content;
compiled = compiled.replace(/import .* from ['"]([^'"]+)['"];?/g, (line, specifier) => {
  if (specifier === 'vue') return line.replace(specifier, pathToFileURL(require.resolve('vue')).href);
  if (specifier.endsWith('/reader.ts')) return 'const useReaderStore = () => globalThis.webtoonTestReader;';
  if (specifier.endsWith('/pagination.ts')) {
    // 解码成功即视为这一页有了真实高度，推进整卷高度。
    return 'const decodePageImage = async (imgEl) => {'
      + ' const idx = Number(imgEl?.getAttribute?.("data-lazy-index"));'
      + ' if (Number.isFinite(idx)) globalThis.__webtoonDecodedThrough = Math.max(globalThis.__webtoonDecodedThrough || 0, idx + 1);'
      + ' return true; };'
      + ' const releaseDistantPageUrls = () => {};';
  }
  if (specifier.endsWith('/runtimeLogs.ts')) return 'const logRuntimeOperation = () => {};';
  if (specifier.endsWith('/useI18n.ts')) return 'const useI18n = () => ({ t: value => value });';
  if (specifier.endsWith('/ReaderFooter.vue')) return 'const ReaderFooter = { render: () => null };';
  if (specifier.startsWith('../')) return line.replace(specifier, new URL('../src/components/' + specifier, import.meta.url).href);
  return line;
});
const { code } = await transform(compiled, { loader: 'ts', format: 'esm', target: 'esnext' });
const { default: WebtoonView } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

function pageIndex(el) {
  const list = el?.closest?.('[data-reader-scroll]')?.querySelectorAll('.webtoon-page');
  return list ? [...list].indexOf(el) : -1;
}
window.HTMLElement.prototype.getBoundingClientRect = function () {
  const index = pageIndex(this);
  if (index >= 0) return { top: index * PAGE_HEIGHT, bottom: (index + 1) * PAGE_HEIGHT, height: PAGE_HEIGHT };
  return { top: 0, bottom: 0, height: 0 };
};
Object.defineProperty(window.HTMLElement.prototype, 'clientHeight', { get: () => VIEWPORT, configurable: true });
Object.defineProperty(window.HTMLElement.prototype, 'clientWidth', { get: () => 390, configurable: true });
// 关键：整卷高度只算到已解码的页，其余为 0 —— 未解码页在浏览器里还没有真实高度。
Object.defineProperty(window.HTMLElement.prototype, 'scrollHeight', {
  get() { return Math.max(VIEWPORT, decodedThrough * PAGE_HEIGHT); },
  configurable: true
});
Object.defineProperty(window.HTMLElement.prototype, 'offsetParent', { get: () => null, configurable: true });
// 真实浏览器会夹住越界赋值：这是「一次定位停在顶部」的直接原因。
Object.defineProperty(window.HTMLElement.prototype, 'scrollTop', {
  configurable: true,
  get() { return this.__scrollTop || 0; },
  set(value) {
    const max = Math.max(0, this.scrollHeight - this.clientHeight);
    this.__scrollTop = Math.min(Math.max(0, Number(value) || 0), max);
  }
});
window.HTMLElement.prototype.scrollTo = function (options) { this.scrollTop = options.top; };
window.HTMLElement.prototype.scrollIntoView = function () {
  const index = pageIndex(this);
  const scroller = this.closest('[data-reader-scroll]');
  if (index >= 0 && scroller) scroller.scrollTop = index * PAGE_HEIGHT;
};

test('解码未完成时恢复位置会被夹住，后续撑高后要真正落到目标页', async () => {
  decodedThrough = 1;
  globalThis.__webtoonDecodedThrough = 1;
  const target = 30;
  globalThis.webtoonTestReader = reactive({
    currentBook: { id: 'manga-clamp', type: 'manga' },
    currentIndex: target,
    layoutConfig: { direction: 'vertical', webtoonFit: 'medium' },
    activePages: Array.from({ length: PAGES }, (_, i) => ({
      pageNumber: i + 1, imageWidth: 390, imageHeight: PAGE_HEIGHT, itemRef: { url: 'blob:' + i }
    })),
    webtoonBounds: { atStart: false, atEnd: false },
    touchProgress() {}
  });
  const app = createApp(WebtoonView);
  app.mount('#app');
  try {
    const root = document.querySelector('[data-reader-scroll]');
    // 整卷高度只够 decodeThrough 页，能滚到的最大值远小于目标页。
    assert.ok(root.scrollTop < target * PAGE_HEIGHT, `此刻浏览器把定位夹在可达范围内（实际 ${root.scrollTop}）`);

    // 让解码逐页推进（相当于用户等待图片加载），位置应随高度增长被重新推到目标页。
    for (let index = 1; index <= PAGES; index++) {
      decodedThrough = index;
      globalThis.__webtoonDecodedThrough = index;
      await new Promise(resolve => setTimeout(resolve, 5));
      if (root.scrollTop === target * PAGE_HEIGHT) break;
    }
    assert.equal(root.scrollTop, target * PAGE_HEIGHT, '撑高后必须真正落到目标页，而不是停在顶部');
    assert.equal(globalThis.webtoonTestReader.currentIndex, target, '恢复期间不能把阅读位置改回卷首');
  } finally { app.unmount(); delete globalThis.webtoonTestReader; }
});

test('整卷高度始终撑不够时，恢复超时也不能把阅读进度改回卷首', async () => {
  decodedThrough = 1;
  globalThis.__webtoonDecodedThrough = 1;
  const target = 25;
  globalThis.webtoonTestReader = reactive({
    currentBook: { id: 'manga-stuck', type: 'manga' },
    currentIndex: target,
    layoutConfig: { direction: 'vertical', webtoonFit: 'medium' },
    activePages: Array.from({ length: PAGES }, (_, i) => ({
      pageNumber: i + 1, imageWidth: 390, imageHeight: PAGE_HEIGHT, itemRef: { url: 'blob:' + i }
    })),
    webtoonBounds: { atStart: false, atEnd: false },
    touchProgress() { throw new Error('恢复未落位时不应写进度'); }
  });
  const app = createApp(WebtoonView);
  app.mount('#app');
  try {
    // 高度永远只够一屏：恢复会持续重试到超时兜底。
    await new Promise(resolve => setTimeout(resolve, 600));
    assert.equal(globalThis.webtoonTestReader.currentIndex, target, '超时兜底不得把位置冲回卷首');
  } finally { app.unmount(); delete globalThis.webtoonTestReader; }
});
