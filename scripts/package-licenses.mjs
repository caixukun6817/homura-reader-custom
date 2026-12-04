import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';

// 发行包内保留项目与第三方许可，不依赖应用运行时联网读取。
export function collectLegalAssets(rootDir) {
  const manifestPath = path.join(rootDir, 'THIRD_PARTY.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  if (manifest.reviewed !== true || !Array.isArray(manifest.items)) {
    throw new Error('第三方来源清单尚未完成审查');
  }
  const files = new Set(['LICENSE', 'THIRD_PARTY_NOTICES.md', 'THIRD_PARTY.json']);
  for (const item of manifest.items) {
    if (item.redistributed === true && item.redistribution !== 'allowed') {
      throw new Error(`第三方分发状态未就绪：${item.name}`);
    }
    for (const file of item.noticeFiles || []) files.add(file);
    for (const file of item.sourceFiles || []) files.add(file);
  }
  return [...files].sort().map(file => {
    const absolute = path.resolve(rootDir, file);
    const relative = path.relative(rootDir, absolute);
    if (!relative || relative.startsWith('..') || path.isAbsolute(relative) || fs.lstatSync(absolute).isSymbolicLink()) {
      throw new Error(`许可资源路径无效：${file}`);
    }
    const real = path.relative(fs.realpathSync(rootDir), fs.realpathSync(absolute));
    if (real.startsWith('..') || path.isAbsolute(real) || !fs.statSync(absolute).isFile()) {
      throw new Error(`许可资源超出项目或不是文件：${file}`);
    }
    return { fileName: `legal/${relative.split(path.sep).join('/')}`, source: fs.readFileSync(absolute) };
  });
}

export function legalNotices(rootDir) {
  let bundledAssets;
  return {
    name: 'homura-legal-notices',
    apply: 'build',
    async buildStart() {
      bundledAssets = collectLegalAssets(rootDir);
      const archive = new JSZip();
      for (const asset of bundledAssets) {
        if (asset.fileName.startsWith('legal/third_party/')) {
          archive.file(asset.fileName.slice('legal/'.length), asset.source, { createFolders: false, date: new Date('2000-01-01T00:00:00Z'), unixPermissions: 0o644 });
        }
      }
      const source = await archive.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE', compressionOptions: { level: 9 }, platform: 'UNIX' });
      bundledAssets.push({ fileName: 'legal/corresponding-sources.zip', source });
      for (const asset of bundledAssets) this.emitFile({ type: 'asset', ...asset });
    },
    closeBundle() {
      if (!bundledAssets) return;
      const androidDir = path.join(rootDir, 'src-tauri/gen/android/app/src/main');
      if (!fs.existsSync(path.join(androidDir, 'AndroidManifest.xml'))) return;
      const destination = path.join(androidDir, 'assets');
      fs.mkdirSync(destination, { recursive: true });
      const realDestination = path.relative(fs.realpathSync(rootDir), fs.realpathSync(destination));
      if (realDestination.startsWith('..') || path.isAbsolute(realDestination)) {
        throw new Error('Android 许可资源目录超出项目');
      }
      // 同时保留普通 APK assets，便于直接用 ZIP 工具提取许可和对应源码。
      for (const asset of bundledAssets) {
        const target = path.join(destination, asset.fileName);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        const realParent = path.relative(fs.realpathSync(destination), fs.realpathSync(path.dirname(target)));
        if (realParent.startsWith('..') || path.isAbsolute(realParent) || (fs.existsSync(target) && fs.lstatSync(target).isSymbolicLink())) {
          throw new Error(`Android 许可资源路径无效：${asset.fileName}`);
        }
        fs.writeFileSync(target, asset.source);
      }
    }
  };
}
