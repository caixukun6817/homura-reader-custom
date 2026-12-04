import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import {
  defaultReaderControls,
  normalizeReaderControls,
  readerTapAction,
  createReaderTapRecognizer,
  READER_DOUBLE_TAP_MS
} from '../src/services/readerControls.ts';

const { window } = new JSDOM('<div id="app"></div>', { url: 'http://localhost/' });
Object.assign(globalThis, {
  window, document: window.document, localStorage: window.localStorage,
  Element: window.Element, HTMLElement: window.HTMLElement,
  SVGElement: window.SVGElement, Node: window.Node
});
window.matchMedia = () => ({ matches: false });
const { createPinia, disposePinia } = await import('pinia');
const { useSettingsStore } = await import('../src/stores/settings.ts');
const CONTROLS_KEY = 'homura_reader_controls_v1';
test.after(() => window.close());

async function settingsFixture(run, saved) {
  localStorage.clear();
  if (saved !== undefined) localStorage.setItem(CONTROLS_KEY, saved);
  const instances = [];
  const reload = () => {
    const pinia = createPinia();
    instances.push(pinia);
    return useSettingsStore(pinia);
  };
  try { await run(reload(), reload); }
  finally { for (const pinia of instances) disposePinia(pinia); }
}

function fakeClock() {
  let now = 1000;
  let sequence = 0;
  const timers = new Map();
  const clock = {
    now: () => now,
    schedule(callback, delay) {
      const id = ++sequence;
      timers.set(id, { callback, at: now + delay });
      return id;
    },
    clear: id => timers.delete(id)
  };
  return {
    clock, timers,
    advance(duration) {
      const end = now + duration;
      for (;;) {
        const due = [...timers].filter(([, timer]) => timer.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
        if (!due) break;
        now = due[1].at;
        timers.delete(due[0]);
        due[1].callback();
      }
      now = end;
    }
  };
}

function tapFixture() {
  const time = fakeClock();
  const recognizer = createReaderTapRecognizer(time.clock);
  const calls = [];
  const tap = (label, overrides = {}) => recognizer.tap({
    x: 100, y: 200, scope: 'page-1:left',
    single: () => calls.push(`单击:${label}`),
    double: () => calls.push(`双击:${label}`),
    ...overrides
  });
  return { ...time, ...recognizer, calls, tap };
}

test('小说与漫画保留各自默认值，返回的配置互不共享', () => {
  const novel = defaultReaderControls('novel');
  const manga = defaultReaderControls('manga');
  assert.deepEqual(novel, {
    tapLeft: 'auto', tapCenter: 'auto', tapRight: 'auto', doubleTap: 'none',
    swipeTurnPage: true, pinchZoom: true, tapIllustrationPreview: true,
    previewDoubleTapZoom: true, swipeDownClose: true, pinchClose: true
  });
  assert.deepEqual(manga, { ...novel, doubleTap: 'preview' });
  novel.tapLeft = 'settings';
  manga.pinchZoom = false;
  assert.equal(defaultReaderControls('novel').tapLeft, 'auto');
  assert.equal(defaultReaderControls('manga').pinchZoom, true);
});

test('非法动作与非布尔开关回退当前分类默认，合法字段仍保留', () => {
  for (const value of [null, 'next', [], 1]) {
    assert.deepEqual(normalizeReaderControls(value, 'manga'), defaultReaderControls('manga'));
  }
  const source = {
    tapLeft: 'previous', tapCenter: 'settings', tapRight: 'NEXT', doubleTap: 'auto',
    swipeTurnPage: false, pinchZoom: 'false', tapIllustrationPreview: 0,
    previewDoubleTapZoom: null, swipeDownClose: false, pinchClose: true,
    extra: 'next'
  };
  const normalized = normalizeReaderControls(source, 'manga');
  assert.deepEqual(normalized, {
    ...defaultReaderControls('manga'), tapLeft: 'previous', tapCenter: 'settings',
    swipeTurnPage: false, swipeDownClose: false
  });
  assert.equal(source.doubleTap, 'auto');
  assert.equal(Object.hasOwn(normalized, 'extra'), false);
});

test('自动左右点击跟随 RTL，显式前后页动作保持阅读顺序', () => {
  const controls = defaultReaderControls('novel');
  assert.deepEqual(['left', 'center', 'right'].map(zone => readerTapAction(controls, zone)), ['previous', 'toolbar', 'next']);
  assert.deepEqual(['left', 'center', 'right'].map(zone => readerTapAction(controls, zone, true)), ['next', 'toolbar', 'previous']);
  controls.tapLeft = 'next';
  controls.tapRight = 'previous';
  controls.tapCenter = 'toc';
  for (const inverted of [false, true]) {
    assert.deepEqual(['left', 'center', 'right'].map(zone => readerTapAction(controls, zone, inverted)), ['next', 'toc', 'previous']);
  }
});

test('设置按分类保存并从新 store 重载，修改小说不覆盖漫画', () => settingsFixture((settings, reload) => {
  const manga = structuredClone({ ...settings.getReaderControls('manga') });
  settings.setReaderControl('novel', 'tapLeft', 'next');
  settings.setReaderControl('novel', 'doubleTap', 'settings');
  settings.setReaderControl('novel', 'swipeTurnPage', false);
  assert.deepEqual({ ...settings.getReaderControls('manga') }, manga);
  const saved = JSON.parse(localStorage.getItem(CONTROLS_KEY));
  assert.equal(saved.novel.tapLeft, 'next');
  assert.equal(saved.novel.swipeTurnPage, false);
  assert.deepEqual(saved.manga, manga);
  const reloaded = reload();
  assert.deepEqual({ ...reloaded.getReaderControls('novel') }, saved.novel);
  assert.deepEqual({ ...reloaded.getReaderControls('manga') }, manga);
}));

test('损坏 JSON 与非法根配置能恢复分类默认并继续保存', async () => {
  for (const saved of ['{broken', 'null', '[]', '"next"']) {
    await settingsFixture((settings, reload) => {
      assert.deepEqual({ ...settings.getReaderControls('novel') }, defaultReaderControls('novel'));
      assert.deepEqual({ ...settings.getReaderControls('manga') }, defaultReaderControls('manga'));
      settings.setReaderControl('manga', 'doubleTap', 'toolbar');
      assert.equal(reload().getReaderControls('manga').doubleTap, 'toolbar');
    }, saved);
  }
});

test('存储中的非法字段逐项归一化，后续写入与重载保留合法值', () => settingsFixture((settings, reload) => {
  const expectedNovel = { ...defaultReaderControls('novel'), tapRight: 'toc', pinchClose: false };
  const expectedManga = { ...defaultReaderControls('manga'), tapCenter: 'none', swipeTurnPage: false };
  assert.deepEqual({ ...settings.getReaderControls('novel') }, expectedNovel);
  assert.deepEqual({ ...settings.getReaderControls('manga') }, expectedManga);
  settings.setReaderControl('novel', 'tapLeft', 'invalid');
  settings.setReaderControl('manga', 'pinchZoom', 'false');
  assert.deepEqual(JSON.parse(localStorage.getItem(CONTROLS_KEY)), { novel: expectedNovel, manga: expectedManga });
  const restored = reload();
  assert.deepEqual({ ...restored.getReaderControls('novel') }, expectedNovel);
  assert.deepEqual({ ...restored.getReaderControls('manga') }, expectedManga);
}, JSON.stringify({
  novel: { tapLeft: null, tapRight: 'toc', doubleTap: 'auto', pinchZoom: 0, pinchClose: false },
  manga: { tapCenter: 'none', doubleTap: 'unknown', swipeTurnPage: false }, ignored: true
})));

test('按分类恢复只重置当前分类，另一分类重载后保持自定义', () => settingsFixture((settings, reload) => {
  settings.setReaderControl('novel', 'tapRight', 'settings');
  settings.setReaderControl('novel', 'pinchClose', false);
  settings.setReaderControl('manga', 'doubleTap', 'toc');
  settings.setReaderControl('manga', 'previewDoubleTapZoom', false);
  const novel = { ...settings.getReaderControls('novel') };
  settings.resetReaderControls('manga');
  assert.deepEqual({ ...settings.getReaderControls('manga') }, defaultReaderControls('manga'));
  assert.deepEqual({ ...settings.getReaderControls('novel') }, novel);
  let restored = reload();
  assert.deepEqual({ ...restored.getReaderControls('novel') }, novel);
  settings.setReaderControl('manga', 'tapLeft', 'toolbar');
  const manga = { ...settings.getReaderControls('manga') };
  settings.resetReaderControls('novel');
  restored = reload();
  assert.deepEqual({ ...restored.getReaderControls('novel') }, defaultReaderControls('novel'));
  assert.deepEqual({ ...restored.getReaderControls('manga') }, manga);
}));

test('未配置双击的单击立即执行且不创建定时器', () => {
  const { tap, calls, timers, advance } = tapFixture();
  tap('第一下', { double: undefined });
  assert.deepEqual(calls, ['单击:第一下']);
  assert.equal(timers.size, 0);
  advance(READER_DOUBLE_TAP_MS * 2);
  assert.deepEqual(calls, ['单击:第一下']);
});

test('双击只执行第二次指定动作，等待中的单击与定时器全部撤销', () => {
  const { tap, calls, timers, advance } = tapFixture();
  tap('第一下');
  advance(80);
  assert.deepEqual(calls, []);
  tap('第二下');
  assert.deepEqual(calls, ['双击:第二下']);
  assert.equal(timers.size, 0);
  advance(READER_DOUBLE_TAP_MS * 2);
  assert.deepEqual(calls, ['双击:第二下']);
});

test('相邻坐标的不同区域不配对，距离过远的同区域也分别执行单击', () => {
  for (const overrides of [{ scope: 'page-1:center', x: 102 }, { x: 133 }]) {
    const { tap, calls, timers, advance } = tapFixture();
    tap('第一下');
    advance(40);
    tap('第二下', overrides);
    assert.deepEqual(calls, ['单击:第一下']);
    assert.equal(timers.size, 1);
    advance(READER_DOUBLE_TAP_MS);
    assert.deepEqual(calls, ['单击:第一下', '单击:第二下']);
    assert.equal(timers.size, 0);
  }
});

test('取消清理定时器，已取消的迟到回调不能触发旧单击', () => {
  const { tap, cancel, calls, timers, advance } = tapFixture();
  tap('已取消');
  const staleCallback = [...timers.values()][0].callback;
  cancel();
  cancel();
  assert.equal(timers.size, 0);
  staleCallback();
  advance(READER_DOUBLE_TAP_MS * 2);
  assert.deepEqual(calls, []);
  tap('新点击');
  advance(READER_DOUBLE_TAP_MS);
  assert.deepEqual(calls, ['单击:新点击']);
  assert.equal(timers.size, 0);
});

test('过期单击只执行一次，之后的点击重新开始双击窗口', () => {
  const { tap, calls, timers, advance } = tapFixture();
  tap('第一下');
  advance(READER_DOUBLE_TAP_MS - 1);
  assert.deepEqual(calls, []);
  advance(1);
  assert.deepEqual(calls, ['单击:第一下']);
  assert.equal(timers.size, 0);
  tap('第二下');
  advance(READER_DOUBLE_TAP_MS);
  assert.deepEqual(calls, ['单击:第一下', '单击:第二下']);
  assert.equal(timers.size, 0);
});

test('三击只组成一组双击，第三击独立到期且无残留回调', () => {
  const { tap, calls, timers, advance } = tapFixture();
  tap('第一下');
  advance(50);
  tap('第二下');
  advance(50);
  tap('第三下');
  assert.deepEqual(calls, ['双击:第二下']);
  assert.equal(timers.size, 1);
  advance(READER_DOUBLE_TAP_MS);
  assert.deepEqual(calls, ['双击:第二下', '单击:第三下']);
  assert.equal(timers.size, 0);
  advance(READER_DOUBLE_TAP_MS * 2);
  assert.deepEqual(calls, ['双击:第二下', '单击:第三下']);
});
