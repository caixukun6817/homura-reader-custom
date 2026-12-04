import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const target = path.join(rootDir, 'public/vendor/tailwind.js');
const url = 'https://cdn.tailwindcss.com/3.4.16';
const expected = '3f81aa7f6ecdb1acc14c202e513dfee00b6c7703cd81ce1be25bf5215a92e8cb';
const sha256 = data => createHash('sha256').update(data).digest('hex');

if (fs.existsSync(target)) {
  if (fs.lstatSync(target).isSymbolicLink() || sha256(fs.readFileSync(target)) !== expected) {
    throw new Error('本地开发 Tailwind 文件与固定版本不符，请先核对该文件');
  }
  console.log('[dev-vendor] 已有校验通过的 Tailwind 3.4.16');
} else {
  console.log('[dev-vendor] 从官方 CDN 获取开发专用 Tailwind 3.4.16');
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`开发资源下载失败：HTTP ${response.status}`);
  const data = Buffer.from(await response.arrayBuffer());
  if (data.length !== 451131 || sha256(data) !== expected) {
    throw new Error('官方开发资源的大小或 SHA-256 与固定记录不符');
  }
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, data, { flag: 'wx' });
  console.log('[dev-vendor] 大小与 SHA-256 校验通过；此缓存不纳入源码或 APK 发行');
}
