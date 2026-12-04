import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { createPinia, setActivePinia, disposePinia } from 'pinia';
import {
  fetchStableReleases,
  formatReleaseDate,
  parseAtomReleases,
  parseExpandedAssetsHtml,
  resetReleasesCache
} from '../src/services/updates.ts';
import {
  canDownloadUpdateInApp,
  loadPendingUpdate,
  savePendingUpdate,
  downloadUpdateAsset,
  cancelUpdateDownload,
  installDownloadedUpdate
} from '../src/services/updateDownload.ts';

// 仅适配 Vite 的 JSON 导入，Store 与服务使用真实实现。
const packageInfo = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const jsonHook = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === '../../package.json' && context.parentURL?.endsWith('/src/stores/updates.ts')) {
      return { url: `data:text/javascript,export default ${encodeURIComponent(JSON.stringify(packageInfo))}`, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  }
});
const { useUpdateStore } = await import('../src/stores/updates.ts');
jsonHook.deregister();

async function withBlockedNetwork(run) {
  const calls = { fetch: [], invoke: [], listen: [], browser: [], storageWrites: [] };
  const staleRelease = { version: '99.0.0', tag: 'v99.0.0', assets: [] };
  const storage = new Map([
    ['homura_block_startup_update_check', '0'],
    ['homura_debug_auto_update_check', '1'],
    ['homura_releases_cache_v1', JSON.stringify({ cachedAt: Date.now(), releases: [staleRelease], etag: 'old' })],
    ['homura_pending_update_v1', JSON.stringify({
      downloadId: 'old_update', path: '/cache/updates/old.apk', fileName: 'old.apk',
      version: '99.0.0', size: 100, platform: 'android'
    })]
  ]);
  const replacements = {
    fetch: async (...args) => { calls.fetch.push(args); throw new Error('更新不应访问网络'); },
    window: {
      __TAURI__: {
        core: { invoke: async (...args) => { calls.invoke.push(args); throw new Error('更新不应调用原生桥'); } },
        event: { listen: async (...args) => { calls.listen.push(args); return () => {}; } }
      },
      open: (...args) => calls.browser.push(args)
    },
    document: { createElement: () => ({ click: () => calls.browser.push('click') }) },
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => { calls.storageWrites.push(key); storage.set(key, String(value)); },
      removeItem: key => storage.delete(key)
    }
  };
  const previous = new Map(Object.keys(replacements).map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  for (const [key, value] of Object.entries(replacements)) {
    Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
  }
  const pinia = createPinia();
  setActivePinia(pinia);
  try {
    await run({ calls, storage });
    assert.deepEqual(calls, { fetch: [], invoke: [], listen: [], browser: [], storageWrites: [] });
  } finally {
    disposePinia(pinia);
    for (const [key, descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
  }
}

test('默认、强制和并发检查均返回空结果，不读取旧版缓存或回退原生请求', () => withBlockedNetwork(async () => {
  assert.deepEqual(await fetchStableReleases(), []);
  assert.deepEqual(await fetchStableReleases({ force: true }), []);
  const results = await Promise.all(Array.from({ length: 8 }, (_, index) => fetchStableReleases({ force: index % 2 === 0 })));
  assert.deepEqual(results, Array.from({ length: 8 }, () => []));
  resetReleasesCache({ preserveStorage: true });
  assert.deepEqual(await fetchStableReleases(), []);
}));

test('旧待安装记录被忽略，直接调用下载和安装也在触碰原生桥前拒绝', () => withBlockedNetwork(async ({ storage }) => {
  const before = new Map(storage);
  assert.equal(canDownloadUpdateInApp(), false);
  assert.equal(loadPendingUpdate(), null);
  savePendingUpdate({ downloadId: 'new_update', version: '99.0.0' });
  await assert.rejects(downloadUpdateAsset({
    downloadId: 'new_update', url: 'https://github.com/Leon-Ning-san/HomuraReader/releases/download/v99.0.0/new.apk',
    fileName: 'new.apk', expectedSize: 100, onProgress: () => assert.fail('不应订阅下载进度')
  }), { code: 'UPDATES_DISABLED' });
  assert.equal(await cancelUpdateDownload('old_update'), false);
  await assert.rejects(installDownloadedUpdate({ downloadId: 'old_update', path: '/cache/updates/old.apk' }), { code: 'UPDATES_DISABLED' });
  assert.deepEqual(storage, before, '禁用更新不应修改书架、偏好或现存文件记录');
}));

test('真实更新 Store 的全部旧界面动作保持关闭，不显示新版提示或恢复待安装包', () => withBlockedNetwork(async ({ storage }) => {
  const before = new Map(storage);
  const store = useUpdateStore();
  assert.equal(store.appVersion, packageInfo.version);
  assert.equal(await store.checkForUpdates({ startup: true }), false);
  assert.equal(await store.checkForUpdates(), false);
  store.handlePrimaryUpdateAction();
  store.openUpdateDialog();
  store.openChangelog();
  await store.loadChangelog(true);
  assert.equal(await store.startUpdateDownload(), false);
  assert.equal(await store.cancelCurrentDownload(), false);
  assert.equal(await store.installDownloadedUpdate(), false);
  await store.closeUpdateDialog();
  store.closeChangelog();
  assert.equal(store.updateDialogOpen, false);
  assert.equal(store.changelogOpen, false);
  assert.equal(store.updateStatus, 'idle');
  assert.equal(store.changelogStatus, 'idle');
  assert.equal(store.hasNewRelease, false);
  assert.equal(store.hasPendingInstall, false);
  assert.equal(store.downloadedUpdate, null);
  assert.equal(store.latestRelease, null);
  assert.deepEqual(store.releases, []);
  assert.equal(store.downloadState.path, '');
  assert.deepEqual(storage, before);
}));

test('生产入口与权限表关闭原生更新，设置和启动代码没有更新触发器', () => {
  const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
  const rust = read('src-tauri/src/lib.rs');
  const handlers = rust.match(/tauri::generate_handler!\[([\s\S]*?)\]/)?.[1];
  const permissions = read('src-tauri/permissions/native.toml');
  const capability = JSON.parse(read('src-tauri/capabilities/default.json'));
  const config = JSON.parse(read('src-tauri/tauri.conf.json'));
  assert.match(rust, /#\[cfg\(test\)\]\s*mod update_downloader;/);
  assert.doesNotMatch(handlers, /update_downloader/);
  assert.doesNotMatch(permissions, /download_update_asset|cancel_update_download|open_update_file|fetch_release_feed|fetch_release_assets/);
  assert.doesNotMatch(rust, /\.plugin\(tauri_plugin_android_installer::init\(\)\)/);
  assert.equal(capability.permissions.includes('android-installer:default'), false);
  assert.doesNotMatch(config.app.security.csp, /api\.github\.com/);
  assert.doesNotMatch(config.app.security.devCsp, /api\.github\.com/);
  assert.match(handlers, /sync_webdav::sync_webdav_request/);
  assert.match(handlers, /webdav_books::webdav_read/);
  assert.doesNotMatch(read('src/App.vue'), /updates\.checkForUpdates\(/);
  const settings = read('src/components/SettingsView.vue');
  assert.doesNotMatch(settings, /openUpdatePanel|settings\.blockStartupUpdateCheck/);
  assert.match(settings, /t\('已屏蔽更新'\)/);
});

test('parseAtomReleases 离线解析订阅并过滤预发布版与清洗更新日志', () => {
  const xml = `<feed>
    <entry>
      <id>tag:github.com,2008:Repository/1/v2.4.0-beta.1</id>
      <updated>2026-11-24T12:00:00Z</updated>
      <link rel="alternate" href="https://github.com/Leon-Ning-san/HomuraReader/releases/tag/v2.4.0-beta.1"/>
      <title>HOMURA v2.4.0-beta.1</title>
      <content type="html">&lt;h2&gt;更新日志&lt;/h2&gt;&lt;ul&gt;&lt;li&gt;测试版&lt;/li&gt;&lt;/ul&gt;</content>
    </entry>
    <entry>
      <id>tag:github.com,2008:Repository/1/v2.3.3</id>
      <updated>2026-11-22T16:40:37Z</updated>
      <link rel="alternate" href="https://github.com/Leon-Ning-san/HomuraReader/releases/tag/v2.3.3"/>
      <title>HOMURA v2.3.3</title>
      <content type="html">&lt;h2&gt;更新日志&lt;/h2&gt;
      &lt;h3&gt;新功能&lt;/h3&gt;&lt;ul&gt;&lt;li&gt;优化书架导入反馈（b8f867c）&lt;/li&gt;&lt;/ul&gt;
      &lt;h3&gt;问题修复&lt;/h3&gt;&lt;ul&gt;&lt;li&gt;修正继续阅读卡高度（9b80ae8）&lt;/li&gt;&lt;/ul&gt;</content>
    </entry>
  </feed>`;
  const releases = parseAtomReleases(xml);
  assert.equal(releases.length, 1);
  assert.equal(releases[0].version, '2.3.3');
  assert.equal(releases[0].tag, 'v2.3.3');
  assert.equal(releases[0].dateLabel, formatReleaseDate('2026-11-22T16:40:37Z'));
  assert.deepEqual(releases[0].notes.groups, [
    { title: '新增', items: ['优化书架导入反馈'] },
    { title: '修复', items: ['修正继续阅读卡高度'] }
  ]);
});

test('parseExpandedAssetsHtml 离线解析安装包并过滤非本仓库链接', () => {
  const html = `
    <a href="/Leon-Ning-san/HomuraReader/releases/download/v2.3.3/HOMURA_2.3.3_universal.dmg">dmg</a>
    <a href="/Leon-Ning-san/HomuraReader/releases/download/v2.3.3/HOMURA_2.3.3_universal.dmg">dup</a>
    <a href="/Leon-Ning-san/HomuraReader/releases/download/v2.3.3/HOMURA_2.3.3_arm64.apk">apk</a>
    <a href="https://evil.example.com/Leon-Ning-san/HomuraReader/releases/download/v2.3.3/bad.dmg">bad</a>`;
  assert.deepEqual(parseExpandedAssetsHtml(html).map(({ name, url, size }) => ({ name, url, size })), [
    { name: 'HOMURA_2.3.3_universal.dmg', url: 'https://github.com/Leon-Ning-san/HomuraReader/releases/download/v2.3.3/HOMURA_2.3.3_universal.dmg', size: 0 },
    { name: 'HOMURA_2.3.3_arm64.apk', url: 'https://github.com/Leon-Ning-san/HomuraReader/releases/download/v2.3.3/HOMURA_2.3.3_arm64.apk', size: 0 }
  ]);
});
