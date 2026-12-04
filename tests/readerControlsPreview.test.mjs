import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';
import { parse, compileScript } from '@vue/compiler-sfc';
import { transform } from 'esbuild';
import { defaultReaderControls } from '../src/services/readerControls.ts';

const { window } = new JSDOM('<div id="app"></div>', { url: 'http://localhost/' });
Object.assign(globalThis, {
  window, document: window.document, Element: window.Element,
  HTMLElement: window.HTMLElement, SVGElement: window.SVGElement, Node: window.Node
});
window.matchMedia = () => ({ matches: true });
Object.defineProperties(window, { innerWidth: { value: 400 }, innerHeight: { value: 800 } });
const { createApp, reactive, shallowReactive, h, nextTick } = await import('vue');
const require = createRequire(import.meta.url);
const source = await readFile(new URL('../src/components/ReaderImagePreview.vue', import.meta.url), 'utf8');
const { descriptor } = parse(source);
let compiled = compileScript(descriptor, { id: 'reader-controls-preview', inlineTemplate: true }).content;
compiled = compiled.replace(/from ["']vue["']/g, `from '${pathToFileURL(require.resolve('vue')).href}'`);
for (const [name, key] of [['Reader', 'reader'], ['Settings', 'settings'], ['Ui', 'ui'], ['Theme', 'theme']]) {
  compiled = compiled.replace(new RegExp(`import \\{ use${name}Store \\} from [^;]+;`), `const use${name}Store = () => globalThis.__previewControls.${key};`);
}
compiled = compiled.replace(/import \{ useI18n \} from [^;]+;/, 'const useI18n = () => ({ t: key => key });');
compiled = compiled.replace(/import \{ applyAndroidSystemBars \} from [^;]+;/, 'const applyAndroidSystemBars = async () => {};');
compiled = compiled.replace("import MdIcon from './MdIcon.vue';", 'const MdIcon = { render: () => null };');
compiled = compiled.replace(/from '(\.\.\/[^']+\.ts)'/g, (_, path) => `from '${new URL('../src/components/' + path, import.meta.url).href}'`);
const { code } = await transform(compiled, { loader: 'ts', format: 'esm', target: 'esnext' });
const { default: ReaderImagePreview } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

async function fixture(overrides, run) {
  const controls = reactive({ ...defaultReaderControls('manga'), ...overrides });
  let closed = 0;
  const ui = shallowReactive({
    imagePreview: { src: 'blob:test-page', sourceEl: null, naturalWidth: 400, naturalHeight: 800 },
    imagePreviewClosing: false,
    clearImagePreview() { closed++; this.imagePreview = null; }
  });
  globalThis.__previewControls = {
    reader: { currentBook: { id: 'manga', type: 'manga' } },
    settings: { getReaderControls: () => controls }, ui,
    theme: { readerSurfaceMode: 'settings', effectiveSurfaceMode: 'light' }
  };
  const app = createApp({ render: () => h(ReaderImagePreview) });
  app.mount('#app');
  for (let i = 0; i < 3; i++) await nextTick();
  const root = document.querySelector('.reader-image-preview');
  function pointer(type, id, x, y) {
    const event = new window.Event(type, { bubbles: true, cancelable: true });
    Object.assign(event, { pointerId: id, pointerType: 'touch', clientX: x, clientY: y, button: 0 });
    root.dispatchEvent(event);
  }
  function tap() {
    pointer('pointerdown', 1, 200, 400);
    pointer('pointerup', 1, 200, 400);
  }
  function pinch(endX) {
    pointer('pointerdown', 1, 50, 400);
    pointer('pointerdown', 2, 350, 400);
    pointer('pointermove', 2, endX, 400);
    pointer('pointerup', 2, endX, 400);
    pointer('pointerup', 1, 50, 400);
  }
  const scale = () => Number(document.querySelector('.reader-image-preview-stage')?.style.transform.match(/scale\(([\d.]+)\)/)?.[1]);
  try { await run({ controls, ui, root, pointer, tap, pinch, scale, closed: () => closed }); }
  finally { app.unmount(); delete globalThis.__previewControls; }
}

test('预览双击放大开关关闭时不缩放，开启后双击放大并再次还原', () => fixture({ previewDoubleTapZoom: false }, ({ controls, tap, scale }) => {
  tap(); tap();
  assert.equal(scale(), 1);
  controls.previewDoubleTapZoom = true;
  tap(); tap();
  assert.equal(scale(), 2.5);
  tap(); tap();
  assert.equal(scale(), 1);
}));

test('预览下滑关闭开关关闭时保留图片，开启后原比例下滑可关闭', () => fixture({ swipeDownClose: false }, async ({ controls, pointer, closed }) => {
  pointer('pointerdown', 1, 200, 200);
  pointer('pointermove', 1, 200, 500);
  pointer('pointerup', 1, 200, 500);
  await nextTick();
  assert.equal(closed(), 0);
  controls.swipeDownClose = true;
  pointer('pointerdown', 1, 200, 200);
  pointer('pointermove', 1, 200, 500);
  pointer('pointerup', 1, 200, 500);
  assert.equal(closed(), 1);
}));

test('关闭双指缩放后两指移动不改变比例，也不触发捏合关闭', () => fixture({ pinchZoom: false }, ({ pinch, scale, closed }) => {
  pinch(1000);
  assert.equal(scale(), 1);
  pinch(60);
  assert.equal(scale(), 1);
  assert.equal(closed(), 0);
}));

test('双指缩放开启时可放大到4倍边界', () => fixture({}, ({ pinch, scale }) => {
  pinch(1600);
  assert.equal(scale(), 4);
}));

test('捏合关闭开关独立控制退出，关闭时缩小会还原到原比例', () => fixture({ pinchClose: false }, ({ controls, pinch, scale, closed }) => {
  pinch(60);
  assert.equal(closed(), 0);
  assert.equal(scale(), 1);
  controls.pinchClose = true;
  pinch(60);
  assert.equal(closed(), 1);
}));

test('单击后立即捏合不会留下稍后切换工具栏的定时器', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  return fixture({}, async ({ tap, pinch, root }) => {
    tap();
    pinch(350);
    await nextTick();
    const close = root.querySelector('.reader-image-preview-close');
    assert.equal(close.classList.contains('is-hidden'), false);
    t.mock.timers.tick(280);
    await nextTick();
    assert.equal(close.classList.contains('is-hidden'), false);
  });
});

test('即使关闭所有预览手势，关闭按钮仍可退出', () => fixture({ pinchZoom: false, previewDoubleTapZoom: false, swipeDownClose: false, pinchClose: false }, ({ root, closed }) => {
  root.querySelector('.reader-image-preview-close').click();
  assert.equal(closed(), 1);
}));
