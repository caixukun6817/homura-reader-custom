import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';

const { window } = new JSDOM('<div id="app"></div>', { url: 'http://localhost/' });
Object.assign(globalThis, {
  window, document: window.document,
  Element: window.Element, HTMLElement: window.HTMLElement, SVGElement: window.SVGElement,
  // settings store 走全局 localStorage；jsdom 的挂在 window 上
  localStorage: window.localStorage,
  Storage: window.Storage
});

const { createPinia, setActivePinia } = await import('pinia');
const { useSettingsStore } = await import('../src/stores/settings.ts');

const KEY = 'homura_hide_recent_tab';

function freshSettings() {
  setActivePinia(createPinia());
  return useSettingsStore();
}

test('「最近」入口默认显示', () => {
  localStorage.clear();
  assert.equal(freshSettings().hideRecentTab, false);
});

test('开关写入 localStorage，重新加载后保持', () => {
  localStorage.clear();
  const settings = freshSettings();
  settings.setHideRecentTab(true);
  assert.equal(localStorage.getItem(KEY), '1');

  // 重新创建 store 模拟重启，读取持久化值
  assert.equal(freshSettings().hideRecentTab, true);

  settings.setHideRecentTab(false);
  assert.equal(localStorage.getItem(KEY), '0');
  assert.equal(freshSettings().hideRecentTab, false);
});

test('localStorage 不可用时不影响使用', () => {
  const original = Storage.prototype.setItem;
  Storage.prototype.setItem = () => { throw new Error('quota'); };
  try {
    const settings = freshSettings();
    settings.setHideRecentTab(true);
    assert.equal(settings.hideRecentTab, true, '写入失败也要在当前会话生效');
  } finally {
    Storage.prototype.setItem = original;
  }
});

test('导航按设置过滤掉「最近」，其余入口保持顺序', async () => {
  const source = await readFile(new URL('../src/components/SideNav.vue', import.meta.url), 'utf8');
  // 导航项来自 allNavItems，经 hideRecentTab 过滤
  assert.match(source, /allNavItems\.filter\(item => item\.key !== 'recent'\)/);
  for (const key of ['shelf', 'favorite', 'settings']) {
    assert.ok(source.includes(`key: '${key}'`), `导航应保留 ${key}`);
  }
  assert.ok(!/^\s*\{\s*key: 'recent'[^}]*\}\s*\]/m.test(source.split('allNavItems').pop()?.split('];')[0] || ''),
    '过滤后的列表不应再直接包含 recent');
});

test('隐藏后 App 拒绝进入「最近」并回落到书架', async () => {
  const source = await readFile(new URL('../src/App.vue', import.meta.url), 'utf8');
  assert.match(source, /if \(key === 'recent' && settings\.hideRecentTab\) return;/,
    '深链或快捷键不应跳到被隐藏的页面');
  assert.match(source, /watch\(\(\) => settings\.hideRecentTab/,
    '开启开关时应把停留在「最近」的用户带回书架');
});
