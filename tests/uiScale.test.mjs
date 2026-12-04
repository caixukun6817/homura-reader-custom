import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
import { normalizeUiScale, readUiScale, applyUiScale, elementUiScale, UI_SCALE_KEY } from '../src/services/uiScale.ts';

const { window } = new JSDOM('<div id="app"></div>', { url: 'http://localhost/' });
Object.assign(globalThis, {
  window, document: window.document, localStorage: window.localStorage,
  Element: window.Element, HTMLElement: window.HTMLElement, Storage: window.Storage
});
const { createPinia, setActivePinia } = await import('pinia');
const { useSettingsStore } = await import('../src/stores/settings.ts');
function freshSettings() {
  setActivePinia(createPinia());
  return useSettingsStore();
}

test('界面缩放规范化：支持百分比和五点步长，限制到可操作范围', () => {
  for (const [value, expected] of [[90, 90], ['85', 85], [92, 90], [93, 95], [0, 75], [-100, 75], [1000, 125], [null, 100], [undefined, 100], ['', 100], ['invalid', 100], [NaN, 100], [Infinity, 100], [false, 100], [{}, 100]]) {
    assert.equal(normalizeUiScale(value), expected, String(value));
  }
});

test('调小界面后书架增加列数，默认比例保留原有密度', () => {
  for (const [scale, phone, desktop] of [[75, 4, 8], [90, 3, 7], [100, 3, 6], [125, 2, 5]]) {
    applyUiScale(scale);
    assert.equal(document.documentElement.style.getPropertyValue('--homura-ui-columns-3'), String(phone));
    assert.equal(document.documentElement.style.getPropertyValue('--homura-ui-columns-6'), String(desktop));
  }
});

test('界面缩放保存并在新会话恢复，恢复默认也会写盘', () => {
  localStorage.clear();
  const settings = freshSettings();
  assert.equal(settings.uiScale, 100);
  settings.setUiScale(85);
  assert.equal(localStorage.getItem(UI_SCALE_KEY), '85');
  assert.equal(freshSettings().uiScale, 85);
  settings.resetUiScale();
  assert.equal(freshSettings().uiScale, 100);
});

test('界面缩放独立于单本排版和小说漫画默认阅读设置', () => {
  localStorage.clear();
  const settings = freshSettings();
  settings.setReaderDefault('fontSize', 22);
  settings.setDefaultTransitionStyle('manga', 'scroll');
  const before = JSON.stringify(settings.readerDefaults);
  settings.setUiScale(75);
  assert.equal(JSON.stringify(settings.readerDefaults), before);
  assert.equal(settings.getDefaultTransitionStyle('manga'), 'scroll');
  assert.equal(settings.readerDefaults.fontSize, 22);
});

test('存储不可用时缩放仍在当前会话生效，读取失败使用默认值', () => {
  const set = Storage.prototype.setItem;
  const get = Storage.prototype.getItem;
  try {
    Storage.prototype.setItem = () => { throw new Error('quota'); };
    const settings = freshSettings();
    settings.setUiScale(90);
    assert.equal(settings.uiScale, 90);
    applyUiScale(settings.uiScale);
    assert.equal(document.documentElement.style.getPropertyValue('--homura-ui-scale'), '0.9');
    Storage.prototype.getItem = () => { throw new Error('unavailable'); };
    assert.equal(readUiScale(), 100);
  } finally {
    Storage.prototype.setItem = set;
    Storage.prototype.getItem = get;
  }
});

test('启动脚本与运行时对缺失、损坏和越界缩放采用相同恢复值', async () => {
  const boot = await readFile(new URL('../public/homura-boot.js', import.meta.url), 'utf8');
  for (const value of [null, '', 'abc', '90', '125', '93', '5', '250', 'Infinity']) {
    const dom = new JSDOM('<meta id="homuraThemeColor" />', { url: 'http://localhost/', runScripts: 'outside-only' });
    if (value !== null) dom.window.localStorage.setItem(UI_SCALE_KEY, value);
    dom.window.eval(boot);
    const style = dom.window.document.documentElement.style;
    assert.equal(style.getPropertyValue('--homura-ui-scale'), String(normalizeUiScale(value) / 100), String(value));
    applyUiScale(normalizeUiScale(value));
    for (const columns of [3, 4, 5, 6, 8]) {
      assert.equal(style.getPropertyValue(`--homura-ui-columns-${columns}`), document.documentElement.style.getPropertyValue(`--homura-ui-columns-${columns}`));
    }
    dom.window.close();
  }
});

test('缩放坐标使用浏览器累计倍率，旧引擎沿祖先计算，未缩放阅读区保持 1', () => {
  document.body.innerHTML = '<div style="zoom:0.8"><div id="sheet"><button id="target"></button></div></div><div id="reader"></div>';
  document.getElementById('sheet').parentElement.style.zoom = '0.8';
  assert.equal(elementUiScale(document.getElementById('target')), 0.8);
  document.getElementById('sheet').style.zoom = '1.25';
  assert.equal(elementUiScale(document.getElementById('target')), 1);
  assert.equal(elementUiScale(document.getElementById('reader')), 1);
  assert.equal(elementUiScale(null), 1);
  Object.defineProperty(document.getElementById('target'), 'currentCSSZoom', { value: 0.9 });
  assert.equal(elementUiScale(document.getElementById('target')), 0.9);
});
