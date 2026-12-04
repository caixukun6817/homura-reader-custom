/* ============================================================================
   HOMURA · 应用内更新下载
   ----------------------------------------------------------------------------
   本地定制版禁用更新传输和安装，保留兼容接口供旧调用方使用。
   ========================================================================== */

const PENDING_UPDATE_KEY = 'homura_pending_update_v1';

interface DownloadProgressPayload {
  downloadId?: string;
  downloadedBytes?: number;
  totalBytes?: number;
  progress?: number;
  [key: string]: unknown;
}

function updatesDisabledError() {
  return Object.assign(new Error('已屏蔽更新'), { code: 'UPDATES_DISABLED' });
}

export function canDownloadUpdateInApp() {
  return false;
}

export function loadPendingUpdate() {
  return null;
}

export function savePendingUpdate(_update: Record<string, unknown> | null | undefined) {}

export function clearPendingUpdate() {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.removeItem(PENDING_UPDATE_KEY);
  } catch (error) {
    console.warn('清理待安装更新记录失败', error);
  }
}

export function getDownloadErrorMessage(_error: unknown) {
  return '已屏蔽更新';
}

export async function downloadUpdateAsset(_options: {
  downloadId: string;
  url: string;
  fileName: string;
  expectedSize: number;
  onProgress?: (payload: DownloadProgressPayload) => void;
}): Promise<never> {
  throw updatesDisabledError();
}

export async function cancelUpdateDownload(_downloadId: string) {
  return false;
}

export async function installDownloadedUpdate(_update: { downloadId: string; path: string }): Promise<never> {
  throw updatesDisabledError();
}
