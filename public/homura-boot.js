// HOMURA · 启动引导（首帧前同步执行）
// 抽成外部文件而不是内联 <script>：CSP 的 script-src 不含 'unsafe-inline'，
// 内联脚本会被拦死，导致启动白闪与主题恢复失效。放在 head 里以普通脚本同步加载，
// 执行时机与原内联写法一致。

// Android 系统启动页退出后，用同尺寸静态图标无缝接棒到 WebView
if (/Android/i.test(navigator.userAgent) && location.hostname === 'tauri.localhost') {
  document.documentElement.classList.add('homura-native-splash');
}
window.__HOMURA_SPLASH_STARTED_AT__ = performance.now();
document.documentElement.classList.add('homura-splashing');

// 首帧前恢复界面尺寸，避免书架先以原尺寸出现再跳动。
(function () {
  var scale = 100;
  try {
    var saved = localStorage.getItem('homura_ui_scale');
    var number = saved !== null && saved !== '' ? Number(saved) : NaN;
    if (Number.isFinite(number)) scale = Math.min(125, Math.max(75, Math.round(number / 5) * 5));
  } catch (e) {}
  document.documentElement.style.setProperty('--homura-ui-scale', String(scale / 100));
  [3, 4, 5, 6, 8].forEach(function (columns) {
    document.documentElement.style.setProperty('--homura-ui-columns-' + columns, String(Math.max(2, Math.round(columns * 100 / scale))));
  });
})();

// 在首帧渲染前同步恢复主题色与阅读模式，避免启动时从亮色闪到夜间模式
(function () {
  try {
    var theme = localStorage.getItem('homura_theme_color');
    if (theme) document.documentElement.setAttribute('data-theme', theme);
    var savedMode = localStorage.getItem('homura_surface_mode');
    var mode = savedMode === 'dark' ? 'dark' : 'light';
    if (savedMode === 'auto') {
      mode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    }
    document.documentElement.setAttribute('data-mode', mode);
    var pureBlack = localStorage.getItem('homura_pure_black') === 'true';
    document.documentElement.setAttribute('data-black', pureBlack ? 'pure' : 'standard');
    document.documentElement.classList.toggle('dark', mode === 'dark');
    // 移动端浏览器地址栏跟随阅读表面底色，避免启动瞬间白条
    var canvases = { light: '#F8FAFC', dark: '#0F1115' };
    var meta = document.getElementById('homuraThemeColor');
    if (meta) meta.setAttribute('content', mode === 'dark' && pureBlack ? '#000000' : canvases[mode]);
  } catch (e) {}
})();
