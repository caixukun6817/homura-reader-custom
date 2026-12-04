/* ============================================================================
   HOMURA · 应用更新 Store
   ----------------------------------------------------------------------------
   本地定制版关闭应用更新。保留视图所需状态和动作，兼容旧界面调用，
   不恢复旧待安装记录，也不发起检查、下载、安装或远程日志请求。
   ========================================================================== */

import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import packageInfo from '../../package.json';
import {
  detectUpdatePlatform,
  selectReleaseAsset,
  type NormalizedRelease
} from '../services/updates.ts';

interface PendingUpdate {
  size: number;
  version: string;
  path?: string;
  fileName?: string;
  platform?: string;
  packageLabel?: string;
  [key: string]: unknown;
}

export const useUpdateStore = defineStore('updates', () => {
  const appVersion = packageInfo.version;
  const updatePlatform = detectUpdatePlatform();
  const releases = ref<NormalizedRelease[]>([]);
  const latestRelease = ref<NormalizedRelease | null>(null);
  const updateDialogOpen = ref(false);
  const updateStatus = ref('idle');
  const updateError = ref<unknown>(null);
  const downloadError = ref<unknown>(null);
  const changelogOpen = ref(false);
  const changelogStatus = ref('idle');
  const changelogError = ref<unknown>(null);
  const downloadedUpdate = ref<PendingUpdate | null>(null);
  const downloadState = ref({
    progress: 0,
    downloadedBytes: 0,
    totalBytes: 0,
    fileName: '',
    path: '',
    size: 0,
    version: ''
  });
  const updatePackage = computed(() => selectReleaseAsset(null, updatePlatform));
  const hasNewRelease = computed(() => false);
  const hasPendingInstall = computed(() => false);

  async function checkForUpdates(_options: { startup?: boolean } = {}) {
    return false;
  }

  function handlePrimaryUpdateAction() {}
  function openUpdateDialog() {}

  async function startUpdateDownload() {
    return false;
  }

  async function cancelCurrentDownload() {
    return false;
  }

  async function closeUpdateDialog() {
    updateDialogOpen.value = false;
  }

  async function installDownloadedUpdate() {
    return false;
  }

  async function loadChangelog(_force = false) {}
  function openChangelog() {}

  function closeChangelog() {
    changelogOpen.value = false;
  }

  return {
    appVersion,
    updatePlatform,
    releases,
    latestRelease,
    updateDialogOpen,
    updateStatus,
    updateError,
    downloadError,
    changelogOpen,
    changelogStatus,
    changelogError,
    downloadedUpdate,
    downloadState,
    updatePackage,
    hasNewRelease,
    hasPendingInstall,
    checkForUpdates,
    handlePrimaryUpdateAction,
    openUpdateDialog,
    startUpdateDownload,
    cancelCurrentDownload,
    closeUpdateDialog,
    installDownloadedUpdate,
    loadChangelog,
    openChangelog,
    closeChangelog
  };
});
