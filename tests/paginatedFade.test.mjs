import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';
import { parse, compileScript } from '@vue/compiler-sfc';
import { transform } from 'esbuild';
import { defaultReaderControls, READER_DOUBLE_TAP_MS } from '../src/services/readerControls.ts';

const { window } = new JSDOM('<div id="app"></div>');
Object.assign(globalThis, {
  window, document: window.document, Element: window.Element,
  HTMLElement: window.HTMLElement, SVGElement: window.SVGElement, Node: window.Node
});
let reducedMotion = false;
window.matchMedia = () => ({ matches: reducedMotion });
globalThis.ResizeObserver = class {
  observe() {}
  disconnect() {}
};
const { createApp, reactive, shallowReactive, h, nextTick } = await import('vue');
const require = createRequire(import.meta.url);
const source = await readFile(new URL('../src/components/PaginatedView.vue', import.meta.url), 'utf8');
const { descriptor } = parse(source);
let compiled = compileScript(descriptor, { id: 'paginated-fade-test', inlineTemplate: true }).content;
compiled = compiled.replace(/from ["']vue["']/g, `from '${pathToFileURL(require.resolve('vue')).href}'`);
for (const [name, store] of [['Reader', 'reader'], ['Theme', 'theme'], ['Ui', 'ui'], ['Settings', 'settings']]) {
  compiled = compiled.replace(new RegExp(`import \\{ use${name}Store \\} from [^;]+;`), `const use${name}Store = () => globalThis.__fadeTest.${store};`);
}
compiled = compiled.replace(/import \{ useViewport \} from [^;]+;/, 'const useViewport = () => ({ isCompact: computed(() => true) });');
compiled = compiled.replace("import NovelCard from './NovelCard.vue';", "const NovelCard = { props: ['page'], template: '<article>{{ page.html }}</article>' };");
compiled = compiled.replace("import ReaderFooter from './ReaderFooter.vue';", 'const ReaderFooter = { render: () => null };');
compiled = compiled.replace(/from '(\.\.\/[^']+\.ts)'/g, (_, path) => `from '${new URL('../src/components/' + path, import.meta.url).href}'`);
const { code } = await transform(compiled, { loader: 'ts', format: 'esm', target: 'esnext' });
const { default: PaginatedView } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

async function flush() {
  for (let i = 0; i < 12; i++) await nextTick();
}

async function fixture(run) {
  reducedMotion = false;
  const animations = [];
  window.HTMLElement.prototype.animate = function (keyframes, options) {
    const animation = {
      element: this, keyframes, options, onfinish: null, oncancel: null,
      cancelled: false,
      cancel() { this.cancelled = true; this.oncancel?.(); },
      finish() { this.onfinish?.(); }
    };
    animations.push(animation);
    return animation;
  };
  const calls = [];
  const reader = shallowReactive({
    currentBook: { id: 'fade-test', type: 'novel' }, currentIndex: 0, transitionStyle: 'fade',
    openingBook: false,
    activePages: Array.from({ length: 5 }, (_, i) => ({ pageNumber: i + 1, html: `第 ${i + 1} 页` })),
    activeBufferSlot: 0, activeTransitionAnims: [], renderToken: 0,
    layoutConfig: reactive({ direction: 'ltr', spread: 1 }),
    effectiveDouble: false, touchProgress() {}, handleViewportChange() {},
    isNavigationInverted() { return this.layoutConfig.direction === 'rtl'; },
    isAtPagedBoundary(forward) { return forward ? this.currentIndex === this.activePages.length - 1 : this.currentIndex === 0; },
    onLeftButtonClick() { this.isNavigationInverted() ? this.goNextPage() : this.goPrevPage(); },
    onRightButtonClick() { this.isNavigationInverted() ? this.goPrevPage() : this.goNextPage(); },
    goNextPage() {
      calls.push('next');
      this.currentIndex = Math.min(this.activePages.length - 1, this.currentIndex + 1);
    },
    goPrevPage() {
      calls.push('previous');
      this.currentIndex = Math.max(0, this.currentIndex - 1);
    },
    getSpreadPair(index) { return [this.activePages[index]]; }
  });
  const theme = reactive({ transitionStyle: 'fade' });
  const ui = reactive({
    readerDrawerOpen: false,
    toggleChrome() { calls.push('toolbar'); },
    openToc() { calls.push('toc'); this.readerDrawerOpen = true; },
    openSettings() { calls.push('settings'); this.readerDrawerOpen = true; }
  });
  const preferences = reactive({ novel: defaultReaderControls('novel'), manga: defaultReaderControls('manga') });
  const settings = { getReaderControls: type => preferences[type] };
  globalThis.__fadeTest = { reader, theme, ui, settings };
  const app = createApp({ render: () => h(PaginatedView) });
  app.mount('#app');
  const slots = [...document.querySelectorAll('.stage-buffer-layer')];
  const gesture = document.querySelector('.reader-gesture-layer');
  gesture.getBoundingClientRect = () => ({ left: 0, top: 0, width: 400, height: 600 });
  const pointer = (type, x = 200, y = 200, options = {}) => {
    const event = new window.MouseEvent(type, { clientX: x, clientY: y, bubbles: true, cancelable: true, detail: 1 });
    Object.defineProperties(event, {
      pointerType: { value: options.pointerType || 'touch' },
      pointerId: { value: options.pointerId ?? 1 },
      isPrimary: { value: options.isPrimary ?? true }
    });
    gesture.dispatchEvent(event);
    return event;
  };
  const tap = (x = 200, y = 200, options = {}) => {
    pointer('pointerdown', x, y, options);
    pointer('pointerup', x, y, options);
    pointer('click', x, y, options);
  };
  const turn = async (index, direction = 'enter-from-right') => {
    reader.currentIndex = index;
    reader.renderFn(direction);
    await flush();
  };
  await flush();
  try { await run({ reader, theme, ui, settings, preferences, calls, app, slots, animations, turn, pointer, tap }); }
  finally { app.unmount(); delete globalThis.__fadeTest; }
}

test('淡入保留旧页托底、新页覆盖；正反翻页结束只留下目标页', () => fixture(async ({ reader, slots, animations, turn }) => {
  assert.equal(animations.length, 0);
  for (const index of [1, 0]) {
    const previous = reader.activeBufferSlot;
    await turn(index, index ? 'enter-from-right' : 'enter-from-left');
    const incoming = slots[reader.activeBufferSlot];
    assert.equal(slots[previous].style.opacity, '1');
    assert.equal(incoming.style.opacity, '1');
    assert.ok(Number(incoming.style.zIndex) > Number(slots[previous].style.zIndex));
    const animation = animations.at(-1);
    assert.equal(animation.element, incoming);
    assert.deepEqual(animation.keyframes, [{ opacity: 0 }, { opacity: 1 }]);
    animation.finish();
    await flush();
    assert.equal(slots[previous].style.opacity, '0');
    assert.equal(incoming.style.opacity, '1');
    assert.equal(reader.activeTransitionAnims.length, 0);
  }
}));

test('连续翻页合并到最后目标，跳读打断后旧回调不能改写复用的槽位', () => fixture(async ({ reader, slots, animations, turn }) => {
  await turn(1);
  await turn(2);
  await turn(3);
  assert.equal(animations.length, 1);
  animations[0].finish();
  await flush();
  assert.equal(animations.length, 2);
  assert.match(slots[reader.activeBufferSlot].textContent, /第 4 页/);
  const staleFinish = animations[1].onfinish;
  await turn(4, 'none');
  assert.equal(animations[1].cancelled, true);
  staleFinish();
  await flush();
  assert.match(slots[reader.activeBufferSlot].textContent, /第 5 页/);
  assert.equal(slots[reader.activeBufferSlot].style.opacity, '1');
  assert.equal(slots[1 - reader.activeBufferSlot].style.opacity, '0');
}));

test('打开抽屉与切换翻页方式会同步收稳淡入，取消事件同样释放动画', () => fixture(async ({ reader, theme, ui, slots, animations, turn }) => {
  await turn(1);
  ui.readerDrawerOpen = true;
  await flush();
  assert.equal(animations[0].cancelled, true);
  assert.equal(slots[1 - reader.activeBufferSlot].style.opacity, '0');
  ui.readerDrawerOpen = false;
  await turn(2);
  reader.transitionStyle = 'none';
  await flush();
  assert.equal(animations[1].cancelled, true);
  reader.transitionStyle = 'fade';
  await flush();
  await turn(3);
  animations[2].cancel();
  await flush();
  assert.equal(reader.activeTransitionAnims.length, 0);
  assert.equal(slots[1 - reader.activeBufferSlot].style.opacity, '0');
}));

test('淡入期间再次按下会立即收稳，不留下双页叠影或阻塞下一次翻页', () => fixture(async ({ reader, slots, animations, turn }) => {
  await turn(1);
  const down = new window.Event('pointerdown');
  Object.assign(down, { pointerId: 1, pointerType: 'touch', isPrimary: true, clientX: 200, clientY: 200 });
  document.querySelector('.reader-gesture-layer').dispatchEvent(down);
  assert.equal(animations[0].cancelled, true);
  assert.equal(slots[1 - reader.activeBufferSlot].style.opacity, '0');
  await flush();
  await turn(2);
  assert.equal(animations.length, 2);
  animations[1].finish();
  await flush();
  assert.match(slots[reader.activeBufferSlot].textContent, /第 3 页/);
}));

test('覆盖滑动在首帧之前逐一接收后续翻页，按下时同步提交当前纸面', async () => {
  const previousRequest = globalThis.requestAnimationFrame;
  const previousCancel = globalThis.cancelAnimationFrame;
  const frames = new Map();
  let frameId = 0;
  globalThis.requestAnimationFrame = callback => {
    frames.set(++frameId, callback);
    return frameId;
  };
  globalThis.cancelAnimationFrame = id => frames.delete(id);
  try {
    await fixture(async ({ reader, theme, slots, turn }) => {
      reader.transitionStyle = 'slide';
      await flush();
      await turn(1);
      assert.equal(frames.size, 1);
      reader.currentIndex = 2;
      reader.renderFn('enter-from-right');
      reader.currentIndex = 3;
      reader.renderFn('enter-from-right');
      for (let i = 0; i < 4; i++) await flush();
      assert.equal(frameId, 3);
      assert.equal(frames.size, 1);
      assert.match(slots[reader.activeBufferSlot].textContent, /第 4 页/);

      const down = new window.Event('pointerdown');
      Object.assign(down, { pointerId: 1, pointerType: 'touch', isPrimary: true, clientX: 200, clientY: 200 });
      document.querySelector('.reader-gesture-layer').dispatchEvent(down);
      assert.equal(frames.size, 0);
      assert.equal(document.querySelector('.reader-cover-edge'), null);
      assert.equal(slots[reader.activeBufferSlot].style.opacity, '1');
      assert.equal(slots[1 - reader.activeBufferSlot].style.opacity, '0');
    });
  } finally {
    globalThis.requestAnimationFrame = previousRequest;
    globalThis.cancelAnimationFrame = previousCancel;
  }
});

test('减少动态效果与无动画跳读直接切页，卸载时收回进行中的动画', () => fixture(async ({ reader, slots, animations, turn, app }) => {
  reducedMotion = true;
  await turn(1);
  await turn(2, 'none');
  assert.equal(animations.length, 0);
  assert.equal(slots[reader.activeBufferSlot].style.opacity, '1');
  assert.equal(slots[1 - reader.activeBufferSlot].style.opacity, '0');
  reducedMotion = false;
  const animate = window.HTMLElement.prototype.animate;
  delete window.HTMLElement.prototype.animate;
  await turn(3);
  assert.equal(animations.length, 0);
  window.HTMLElement.prototype.animate = animate;
  await turn(4);
  app.unmount();
  await flush();
  assert.equal(animations[0].cancelled, true);
  assert.equal(reader.activeTransitionAnims.length, 0);
  assert.equal(reader.renderFn, null);
}));

test('EPUB 链接在手势层接收鼠标与触摸点击，滑动不触发链接，键盘点击阻止页面导航', () => fixture(async ({ reader, slots }) => {
  reader.currentBook = { id: 'epub-link-gesture', type: 'epub', format: 'epub' };
  await flush();
  const calls = [];
  reader.followEpubLink = (...args) => calls.push(args);
  const stage = slots[reader.activeBufferSlot];
  stage.innerHTML = '<article><div class="epub-content" data-chapter-index="1"><a href="notes.xhtml#note">注释</a></div></article>';
  const link = stage.querySelector('a');
  link.getClientRects = () => [{ left: 20, right: 90, top: 20, bottom: 50 }];
  const gesture = document.querySelector('.reader-gesture-layer');
  gesture.getBoundingClientRect = () => ({ left: 0, top: 0, width: 400, height: 600 });
  const dispatch = (type, pointerType, x = 40, y = 30) => {
    const event = new window.MouseEvent(type, { clientX: x, clientY: y, bubbles: true, cancelable: true, detail: 1 });
    Object.defineProperties(event, { pointerType: { value: pointerType }, pointerId: { value: 1 }, isPrimary: { value: true } });
    gesture.dispatchEvent(event);
  };
  dispatch('pointerdown', 'mouse');
  dispatch('pointerup', 'mouse');
  dispatch('click', 'mouse');
  assert.deepEqual(calls, [['notes.xhtml#note', 1]]);
  dispatch('pointerdown', 'touch');
  dispatch('pointerup', 'touch');
  dispatch('click', 'touch');
  assert.equal(calls.length, 2);
  const keyboardClick = new window.MouseEvent('click', { bubbles: true, cancelable: true, detail: 0 });
  link.dispatchEvent(keyboardClick);
  assert.equal(keyboardClick.defaultPrevented, true);
  assert.equal(calls.length, 3);
  reader.onRightButtonClick = () => {};
  reader.onLeftButtonClick = () => {};
  dispatch('pointerdown', 'touch');
  dispatch('pointerup', 'touch', 250, 30);
  assert.equal(calls.length, 3);
}));

test('自定义左右点击按阅读顺序翻页，触摸与鼠标单击各执行一次并可打开菜单', async () => {
  for (const direction of ['ltr', 'rtl']) {
    await fixture(async ({ reader, preferences, ui, calls, tap }) => {
      reader.layoutConfig.direction = direction;
      Object.assign(preferences.novel, { tapLeft: 'next', tapCenter: 'toc', tapRight: 'previous' });
      await flush();
      tap(40);
      assert.equal(reader.currentIndex, 1);
      tap(40, 200, { pointerType: 'mouse' });
      assert.equal(reader.currentIndex, 2);
      tap(360);
      assert.equal(reader.currentIndex, 1);
      tap(200);
      assert.equal(ui.readerDrawerOpen, true);
      assert.deepEqual(calls, ['next', 'next', 'previous', 'toc']);
    });
  }
});

test('画布双击执行指定菜单动作，既不提前翻页也不补发单击', async t => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: 1000 });
  await fixture(async ({ reader, preferences, calls, tap }) => {
    Object.assign(preferences.novel, { tapRight: 'next', doubleTap: 'settings' });
    tap(320);
    t.mock.timers.tick(80);
    assert.deepEqual(calls, []);
    assert.equal(reader.currentIndex, 0);
    tap(322);
    assert.deepEqual(calls, ['settings']);
    assert.equal(reader.currentIndex, 0);
    t.mock.timers.tick(READER_DOUBLE_TAP_MS * 2);
    assert.deepEqual(calls, ['settings']);
  });
});

test('画布单击在双击窗口到期后只执行一次，下一次点击重新计时', async t => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: 1000 });
  await fixture(async ({ reader, preferences, calls, tap }) => {
    Object.assign(preferences.novel, { tapRight: 'next', doubleTap: 'toolbar' });
    tap(320);
    t.mock.timers.tick(READER_DOUBLE_TAP_MS - 1);
    assert.deepEqual(calls, []);
    t.mock.timers.tick(1);
    assert.deepEqual(calls, ['next']);
    assert.equal(reader.currentIndex, 1);
    tap(320);
    assert.deepEqual(calls, ['next']);
    t.mock.timers.tick(READER_DOUBLE_TAP_MS);
    assert.deepEqual(calls, ['next', 'next']);
    assert.equal(reader.currentIndex, 2);
    t.mock.timers.tick(READER_DOUBLE_TAP_MS * 2);
    assert.deepEqual(calls, ['next', 'next']);
  });
});

test('跨越左右分区边界的相邻两次点击不会合成双击', async t => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: 1000 });
  for (const [first, second, mapping] of [
    [119, 121, { tapLeft: 'none', tapCenter: 'toolbar' }],
    [279, 281, { tapCenter: 'none', tapRight: 'toolbar' }]
  ]) {
    await fixture(async ({ preferences, calls, tap }) => {
      Object.assign(preferences.novel, { ...mapping, doubleTap: 'settings' });
      tap(first);
      t.mock.timers.tick(50);
      tap(second);
      assert.deepEqual(calls, []);
      t.mock.timers.tick(READER_DOUBLE_TAP_MS);
      assert.deepEqual(calls, ['toolbar']);
      t.mock.timers.tick(READER_DOUBLE_TAP_MS);
      assert.deepEqual(calls, ['toolbar']);
    });
  }
});

test('关闭滑动翻页后触摸与鼠标拖动不翻页、不补点击，并取消等待中的单击', async t => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: 1000 });
  await fixture(async ({ reader, preferences, calls, slots, animations, pointer, tap }) => {
    Object.assign(preferences.novel, { swipeTurnPage: false, tapRight: 'next', doubleTap: 'toolbar' });
    for (const pointerType of ['touch', 'mouse']) {
      tap(320, 200, { pointerType });
      t.mock.timers.tick(40);
      pointer('pointerdown', 320, 200, { pointerType });
      pointer('pointermove', 80, 200, { pointerType });
      pointer('pointerup', 80, 200, { pointerType });
      pointer('click', 80, 200, { pointerType });
      t.mock.timers.tick(READER_DOUBLE_TAP_MS * 2);
      assert.equal(reader.currentIndex, 0);
      assert.deepEqual(calls, []);
      assert.equal(animations.length, 0);
      assert.equal(slots[reader.activeBufferSlot].style.transform, 'translate3d(0, 0, 0)');
    }
    preferences.novel.doubleTap = 'none';
    tap(320);
    assert.deepEqual(calls, ['next']);
    assert.equal(reader.currentIndex, 1);
  });
});

test('页码、抽屉、方向和操作设置变更取消未决单击', async t => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: 1000 });
  const changes = [
    ['切页', ({ reader }) => { reader.currentIndex = 1; }],
    ['换书', ({ reader }) => { reader.currentBook = { id: 'other-book', type: 'novel' }; }],
    ['打开抽屉', ({ ui }) => { ui.readerDrawerOpen = true; }],
    ['改变方向', ({ reader }) => { reader.layoutConfig.direction = 'rtl'; }],
    ['改变翻页方式', ({ reader }) => { reader.transitionStyle = 'slide'; }],
    ['改变操作配置', ({ preferences }) => { preferences.novel.tapCenter = 'toc'; }],
    ['开始加载', ({ reader }) => { reader.openingBook = true; }]
  ];
  for (const [label, change] of changes) {
    await fixture(async context => {
      Object.assign(context.preferences.novel, { tapRight: 'next', doubleTap: 'toolbar' });
      context.tap(320);
      t.mock.timers.tick(40);
      change(context);
      // 短暂状态恢复后也不能补发旧操作。
      context.ui.readerDrawerOpen = false;
      context.reader.openingBook = false;
      await flush();
      t.mock.timers.tick(READER_DOUBLE_TAP_MS * 2);
      assert.deepEqual(context.calls, [], label);
    });
  }
});

test('滚动、窗口变化、第二指、指针取消与卸载不会留下延迟操作', async t => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: 1000 });
  const changes = [
    ['滚动', ({ slots, reader }) => slots[reader.activeBufferSlot].dispatchEvent(new window.Event('scroll'))],
    ['窗口失焦', () => window.dispatchEvent(new window.Event('blur'))],
    ['窗口缩放', () => window.dispatchEvent(new window.Event('resize'))],
    ['第二指', ({ pointer }) => {
      pointer('pointerdown', 320);
      pointer('pointerdown', 322, 200, { pointerId: 2, isPrimary: false });
      pointer('pointerup', 320);
      pointer('pointerup', 322, 200, { pointerId: 2, isPrimary: false });
    }],
    ['指针取消', ({ pointer }) => {
      pointer('pointerdown', 320);
      pointer('pointercancel', 320);
    }],
    ['卸载', ({ app }) => app.unmount()]
  ];
  for (const [label, change] of changes) {
    await fixture(async context => {
      Object.assign(context.preferences.novel, { tapRight: 'next', doubleTap: 'toolbar' });
      context.tap(320);
      t.mock.timers.tick(40);
      change(context);
      t.mock.timers.tick(READER_DOUBLE_TAP_MS * 2);
      assert.deepEqual(context.calls, [], label);
      assert.equal(context.reader.currentIndex, 0, label);
    });
  }
});
