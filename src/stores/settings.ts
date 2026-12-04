/* ============================================================================
   HOMURA · 应用设置 Store
   ----------------------------------------------------------------------------
   保存全局外观之外的用户偏好。阅读默认值只影响尚未留下排版记录的作品，
   已读作品继续使用各自的排版记忆；调试开关用于覆盖平台界面能力与启动行为。
   ========================================================================== */

import { acceptHMRUpdate, defineStore } from 'pinia';
import { reactive, ref } from 'vue';
import { isWindows } from '../services/platform.ts';
import { extractInstalledFontName, LATIN_FONT_FOLLOW, resolveFontValue, resolveLatinFontValue } from '../services/readerLayout.ts';
import { configureRuntimeLogs, RUNTIME_LOG_LEVELS, type RuntimeLogLevel } from '../services/runtimeLogs.ts';
import { readSmartStorageConfig, writeSmartStorageConfig } from '../services/smartStorageSettings.ts';
import { defaultReaderControls, normalizeReaderControls, type ReaderControlBookType, type ReaderControls } from '../services/readerControls.ts';
import { normalizeUiScale, readUiScale, UI_SCALE_DEFAULT, UI_SCALE_KEY } from '../services/uiScale.ts';
import { TRANSITION_OPTIONS } from './theme.ts';

const READER_DEFAULTS_KEY = 'homura_reader_defaults';
const READER_CONTROLS_KEY = 'homura_reader_controls_v1';

function readReaderControls(): Record<ReaderControlBookType, ReaderControls> {
  let source: Record<string, unknown> = {};
  try {
    const value = JSON.parse(localStorage.getItem(READER_CONTROLS_KEY) || '{}');
    if (value && typeof value === 'object' && !Array.isArray(value)) source = value;
  } catch {
    // 损坏或不可用的存储沿用原有操作。
  }
  return {
    novel: normalizeReaderControls(source.novel, 'novel'),
    manga: normalizeReaderControls(source.manga, 'manga')
  };
}
const NOVEL_TRANSITION_STYLE_KEY = 'homura_novel_transition_style';
const MANGA_TRANSITION_STYLE_KEY = 'homura_manga_transition_style';
const PINNED_FONTS_KEY = 'homura_pinned_fonts';
const LEGACY_FAVORITE_FONTS_KEY = 'homura_favorite_fonts';
const SHOW_FULLSCREEN_BUTTON_KEY = 'homura_show_fullscreen_button';
const HIDE_RECENT_TAB_KEY = 'homura_hide_recent_tab';
const LEGACY_FORCE_FULLSCREEN_KEY = 'homura_debug_force_fullscreen';
const BLOCK_STARTUP_UPDATE_CHECK_KEY = 'homura_block_startup_update_check';
const LEGACY_DEBUG_AUTO_UPDATE_CHECK_KEY = 'homura_debug_auto_update_check';
const IMPORT_COLLECTION_PROMPT_KEY = 'homura_import_collection_prompt';
const IMPORT_IN_PLACE_KEY = 'homura_import_in_place';
const VOLUME_KEYS_TURN_PAGE_KEY = 'homura_volume_keys_turn_page';
const RUNTIME_LOG_LEVEL_KEY = 'homura_runtime_log_level';
const RUNTIME_LOG_CAPTURE_KEY = 'homura_runtime_log_capture';
const DIRECTIONS = ['ltr', 'rtl', 'vertical'];
const WEBTOON_FITS = ['screen', 'medium', 'wide'];
const LINE_HEIGHTS = ['tight', 'normal', 'loose'];
const PAGE_MARGINS = ['narrow', 'normal', 'wide'];
const DEFAULT_RUNTIME_LOG_LEVEL: RuntimeLogLevel = 'error';

export const DEFAULT_READER_SETTINGS = Object.freeze({
  direction: 'ltr',
  pagedDirection: 'ltr',
  verticalText: false,
  spread: 2,
  coverOffset: true,
  fontSize: 16,
  webtoonFit: 'screen',
  fontFamily: 'song',
  latinFontFamily: LATIN_FONT_FOLLOW,
  lineHeight: 'normal',
  pageMargin: 'normal'
});

function normalizeReaderDefaults(value: unknown) {
  const source = (value && typeof value === 'object' ? value : {}) as Record<string, unknown>;
  const rawFontSize = Number(source.fontSize);
  const fontSize = Number.isFinite(rawFontSize)
    ? Math.min(28, Math.max(14, Math.round(rawFontSize / 2) * 2))
    : DEFAULT_READER_SETTINGS.fontSize;

  return {
    direction: source.direction === 'vertical'
      ? (source.pagedDirection === 'rtl' ? 'rtl' : 'ltr')
      : DIRECTIONS.includes(source.direction as string) ? (source.direction as string) : DEFAULT_READER_SETTINGS.direction,
    pagedDirection: source.direction === 'ltr' || source.direction === 'rtl'
      ? source.direction
      : source.pagedDirection === 'rtl' ? 'rtl' : 'ltr',
    verticalText: source.verticalText === true,
    spread: source.spread === 1 ? 1 : 2,
    coverOffset: typeof source.coverOffset === 'boolean'
      ? source.coverOffset
      : DEFAULT_READER_SETTINGS.coverOffset,
    fontSize,
    webtoonFit: WEBTOON_FITS.includes(source.webtoonFit as string)
      ? (source.webtoonFit as string)
      : DEFAULT_READER_SETTINGS.webtoonFit,
    fontFamily: resolveFontValue(source.fontFamily),
    latinFontFamily: resolveLatinFontValue(source.latinFontFamily),
    lineHeight: LINE_HEIGHTS.includes(source.lineHeight as string)
      ? (source.lineHeight as string)
      : DEFAULT_READER_SETTINGS.lineHeight,
    pageMargin: PAGE_MARGINS.includes(source.pageMargin as string)
      ? (source.pageMargin as string)
      : DEFAULT_READER_SETTINGS.pageMargin
  };
}

function readReaderDefaults() {
  try {
    const raw = localStorage.getItem(READER_DEFAULTS_KEY);
    return raw ? normalizeReaderDefaults(JSON.parse(raw)) : { ...DEFAULT_READER_SETTINGS };
  } catch (err) {
    return { ...DEFAULT_READER_SETTINGS };
  }
}

function writeReaderDefaults(value: unknown) {
  try {
    localStorage.setItem(READER_DEFAULTS_KEY, JSON.stringify(value));
  } catch (err) {
    console.warn('[HOMURA] 阅读默认值保存失败', err);
  }
}

const DEFAULT_TRANSITION_STYLE = 'slide';

function readDefaultTransitionStyle(bookType: 'novel' | 'manga') {
  const key = bookType === 'manga' ? MANGA_TRANSITION_STYLE_KEY : NOVEL_TRANSITION_STYLE_KEY;
  try {
    const saved = localStorage.getItem(key);
    if (TRANSITION_OPTIONS.some(option => option.value === saved)) return saved as string;
    // 兼容旧版：滚动曾保存在共享排版方向中，分页效果则保存在全局主题设置中。
    const rawDefaults = localStorage.getItem(READER_DEFAULTS_KEY);
    if (rawDefaults && JSON.parse(rawDefaults)?.direction === 'vertical') return 'scroll';
    const legacy = localStorage.getItem('homura_transition_style');
    if (TRANSITION_OPTIONS.some(option => option.value === legacy && option.value !== 'scroll')) return legacy as string;
  } catch (err) {
    // 使用默认值。
  }
  return DEFAULT_TRANSITION_STYLE;
}

function writeDefaultTransitionStyle(bookType: 'novel' | 'manga', style: string) {
  try {
    localStorage.setItem(bookType === 'manga' ? MANGA_TRANSITION_STYLE_KEY : NOVEL_TRANSITION_STYLE_KEY, style);
  } catch (err) {
    console.warn('[HOMURA] 分类翻页默认值保存失败', err);
  }
}
function readShowFullscreenButton() {
  try {
    const saved = localStorage.getItem(SHOW_FULLSCREEN_BUTTON_KEY);
    if (saved === '1' || saved === '0') return saved === '1';
    // 旧开关只会额外显示按钮，不会隐藏 Windows 上的入口。
    return isWindows || localStorage.getItem(LEGACY_FORCE_FULLSCREEN_KEY) === '1';
  } catch {
    return isWindows;
  }
}

function readHideRecentTab() {
  try {
    // 默认显示；用户关掉后隐藏底部导航里的「最近」入口。
    return localStorage.getItem(HIDE_RECENT_TAB_KEY) === '1';
  } catch {
    return false;
  }
}

function readBlockStartupUpdateCheck() {
  try {
    const saved = localStorage.getItem(BLOCK_STARTUP_UPDATE_CHECK_KEY);
    if (saved === '1' || saved === '0') return saved === '1';
    return localStorage.getItem(LEGACY_DEBUG_AUTO_UPDATE_CHECK_KEY) === '0';
  } catch {
    return false;
  }
}

function readImportCollectionPrompt() {
  try {
    return localStorage.getItem(IMPORT_COLLECTION_PROMPT_KEY) === '1';
  } catch (err) {
    return false;
  }
}

function readImportInPlace() {
  try {
    return localStorage.getItem(IMPORT_IN_PLACE_KEY) === '1';
  } catch {
    return false;
  }
}

function readVolumeKeysTurnPage() {
  try {
    return localStorage.getItem(VOLUME_KEYS_TURN_PAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function readRuntimeLogLevel(): RuntimeLogLevel {
  try {
    const value = localStorage.getItem(RUNTIME_LOG_LEVEL_KEY);
    return RUNTIME_LOG_LEVELS.includes(value as RuntimeLogLevel)
      ? value as RuntimeLogLevel
      : DEFAULT_RUNTIME_LOG_LEVEL;
  } catch (err) {
    return DEFAULT_RUNTIME_LOG_LEVEL;
  }
}

function readRuntimeLogCapture() {
  try {
    // 默认开启，只有用户明确关闭过才返回 false。
    return localStorage.getItem(RUNTIME_LOG_CAPTURE_KEY) !== '0';
  } catch (err) {
    return true;
  }
}

function normalizePinnedFonts(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of value) {
    if (typeof item !== 'string' || extractInstalledFontName(item) === null) continue;
    if (seen.has(item)) continue;
    seen.add(item);
    result.push(item);
  }
  return result;
}

function readPinnedFonts(): string[] {
  try {
    const raw = localStorage.getItem(PINNED_FONTS_KEY);
    if (raw !== null) return normalizePinnedFonts(JSON.parse(raw));
    const legacy = localStorage.getItem(LEGACY_FAVORITE_FONTS_KEY);
    return legacy !== null ? normalizePinnedFonts(JSON.parse(legacy)) : [];
  } catch (err) {
    return [];
  }
}

function writePinnedFonts(list: string[]) {
  try {
    localStorage.setItem(PINNED_FONTS_KEY, JSON.stringify(list));
  } catch (err) {
    console.warn('[HOMURA] 置顶字体保存失败', err);
  }
}

export const useSettingsStore = defineStore('settings', () => {
  const uiScale = ref(readUiScale());
  const initialSmartStorageConfig = readSmartStorageConfig();
  const readerDefaults = reactive(readReaderDefaults());
  const readerControls = reactive(readReaderControls());

  function getReaderControls(bookType: ReaderControlBookType) {
    return readerControls[bookType];
  }

  function persistReaderControls() {
    try {
      localStorage.setItem(READER_CONTROLS_KEY, JSON.stringify(readerControls));
    } catch (err) {
      console.warn('[HOMURA] 阅读操作保存失败', err);
    }
  }

  function setReaderControl(bookType: ReaderControlBookType, key: keyof ReaderControls, value: unknown) {
    Object.assign(readerControls[bookType], normalizeReaderControls({ ...readerControls[bookType], [key]: value }, bookType));
    persistReaderControls();
  }

  function resetReaderControls(bookType: ReaderControlBookType) {
    Object.assign(readerControls[bookType], defaultReaderControls(bookType));
    persistReaderControls();
  }
  const novelTransitionStyle = ref(readDefaultTransitionStyle('novel'));
  const mangaTransitionStyle = ref(readDefaultTransitionStyle('manga'));
  const pinnedFonts = ref<string[]>(readPinnedFonts());
  const showFullscreenButton = ref(readShowFullscreenButton());
  const hideRecentTab = ref(readHideRecentTab());
  const blockStartupUpdateCheck = ref(readBlockStartupUpdateCheck());
  const importCollectionPrompt = ref(readImportCollectionPrompt());
  const importInPlace = ref(readImportInPlace());
  // 默认关闭：不主动劫持 Android 硬件音量键，用户手动打开后才交给阅读器翻页
  const volumeKeysTurnPage = ref(readVolumeKeysTurnPage());
  const runtimeLogLevel = ref<RuntimeLogLevel>(readRuntimeLogLevel());
  const runtimeLogCapture = ref(readRuntimeLogCapture());
  const smartStorageEnabled = ref(initialSmartStorageConfig.enabled);
  const smartStorageBudgetMb = ref(initialSmartStorageConfig.budgetMb);

  configureRuntimeLogs({ level: runtimeLogLevel.value, capture: runtimeLogCapture.value });

  function setUiScale(value: unknown) {
    uiScale.value = normalizeUiScale(value);
    try {
      localStorage.setItem(UI_SCALE_KEY, String(uiScale.value));
    } catch (err) {
      console.warn('[HOMURA] 界面缩放保存失败', err);
    }
  }

  function resetUiScale() {
    setUiScale(UI_SCALE_DEFAULT);
  }

  function persistReaderDefaults() {
    writeReaderDefaults(readerDefaults);
  }

  function setReaderDefault(key: string, value: unknown) {
    const next = normalizeReaderDefaults({ ...readerDefaults, [key]: value });
    Object.assign(readerDefaults, next);
    persistReaderDefaults();
  }

  function getDefaultTransitionStyle(bookType: 'novel' | 'manga') {
    return bookType === 'manga' ? mangaTransitionStyle.value : novelTransitionStyle.value;
  }

  function setDefaultTransitionStyle(bookType: 'novel' | 'manga', style: string) {
    if (!TRANSITION_OPTIONS.some(option => option.value === style)) return;
    if (bookType === 'manga') mangaTransitionStyle.value = style;
    else novelTransitionStyle.value = style;
    writeDefaultTransitionStyle(bookType, style);
  }

  function resetReaderDefaults() {
    Object.assign(readerDefaults, DEFAULT_READER_SETTINGS);
    persistReaderDefaults();
    setDefaultTransitionStyle('novel', DEFAULT_TRANSITION_STYLE);
    setDefaultTransitionStyle('manga', DEFAULT_TRANSITION_STYLE);
  }

  function setShowFullscreenButton(value: boolean) {
    showFullscreenButton.value = value;
    try {
      localStorage.setItem(SHOW_FULLSCREEN_BUTTON_KEY, value ? '1' : '0');
    } catch (err) {
      console.warn('[HOMURA] 全屏按钮偏好保存失败', err);
    }
  }

  function setHideRecentTab(value: boolean) {
    hideRecentTab.value = value;
    try {
      localStorage.setItem(HIDE_RECENT_TAB_KEY, value ? '1' : '0');
    } catch (err) {
      console.warn('[HOMURA] 隐藏最近入口偏好保存失败', err);
    }
  }

  function setBlockStartupUpdateCheck(value: boolean) {
    blockStartupUpdateCheck.value = value;
    try {
      localStorage.setItem(BLOCK_STARTUP_UPDATE_CHECK_KEY, value ? '1' : '0');
    } catch (err) {
      console.warn('[HOMURA] 启动更新检查偏好保存失败', err);
    }
  }

  function setImportCollectionPrompt(value: unknown) {
    const next = !!value;
    importCollectionPrompt.value = next;
    try {
      localStorage.setItem(IMPORT_COLLECTION_PROMPT_KEY, next ? '1' : '0');
    } catch (err) {
      console.warn('[HOMURA] 导入书库提示开关保存失败', err);
    }
  }

  function setImportInPlace(value: boolean) {
    importInPlace.value = value;
    try {
      localStorage.setItem(IMPORT_IN_PLACE_KEY, value ? '1' : '0');
    } catch (err) {
      console.warn('[HOMURA] 原位置入库偏好保存失败', err);
    }
  }

  function setVolumeKeysTurnPage(value: unknown) {
    const next = !!value;
    volumeKeysTurnPage.value = next;
    try {
      localStorage.setItem(VOLUME_KEYS_TURN_PAGE_KEY, next ? '1' : '0');
    } catch (err) {
      console.warn('[HOMURA] 音量键翻页开关保存失败', err);
    }
  }

  function setRuntimeLogLevel(value: unknown) {
    if (!RUNTIME_LOG_LEVELS.includes(value as RuntimeLogLevel)) return;
    runtimeLogLevel.value = value as RuntimeLogLevel;
    configureRuntimeLogs({ level: runtimeLogLevel.value, capture: runtimeLogCapture.value });
    try {
      localStorage.setItem(RUNTIME_LOG_LEVEL_KEY, runtimeLogLevel.value);
    } catch (err) {
      console.warn('[HOMURA] 日志等级保存失败', err);
    }
  }

  function setRuntimeLogCapture(value: unknown) {
    runtimeLogCapture.value = !!value;
    configureRuntimeLogs({ level: runtimeLogLevel.value, capture: runtimeLogCapture.value });
    try {
      localStorage.setItem(RUNTIME_LOG_CAPTURE_KEY, runtimeLogCapture.value ? '1' : '0');
    } catch (err) {
      console.warn('[HOMURA] 日志捕获开关保存失败', err);
    }
  }

  function persistSmartStorageConfig() {
    const saved = writeSmartStorageConfig({
      enabled: smartStorageEnabled.value,
      budgetMb: smartStorageBudgetMb.value
    });
    smartStorageEnabled.value = saved.enabled;
    smartStorageBudgetMb.value = saved.budgetMb;
  }

  function setSmartStorageEnabled(value: unknown) {
    smartStorageEnabled.value = !!value;
    persistSmartStorageConfig();
  }

  function setSmartStorageBudget(value: unknown) {
    smartStorageBudgetMb.value = Number(value);
    persistSmartStorageConfig();
  }

  function isPinnedFont(value: string) {
    return pinnedFonts.value.includes(value);
  }

  function togglePinnedFont(value: string) {
    if (extractInstalledFontName(value) === null) return false;
    const exists = pinnedFonts.value.includes(value);
    pinnedFonts.value = exists
      ? pinnedFonts.value.filter(item => item !== value)
      : [value, ...pinnedFonts.value];
    writePinnedFonts(pinnedFonts.value);
    return !exists;
  }

  return {
    uiScale,
    setUiScale,
    resetUiScale,
    getReaderControls,
    setReaderControl,
    resetReaderControls,
    readerDefaults,
    pinnedFonts,
    novelTransitionStyle,
    mangaTransitionStyle,
    showFullscreenButton,
    hideRecentTab,
    setHideRecentTab,
    blockStartupUpdateCheck,
    importCollectionPrompt,
    importInPlace,
    volumeKeysTurnPage,
    runtimeLogLevel,
    runtimeLogCapture,
    smartStorageEnabled,
    smartStorageBudgetMb,
    setReaderDefault,
    getDefaultTransitionStyle,
    setDefaultTransitionStyle,
    resetReaderDefaults,
    isPinnedFont,
    togglePinnedFont,
    setShowFullscreenButton,
    setBlockStartupUpdateCheck,
    setImportCollectionPrompt,
    setImportInPlace,
    setVolumeKeysTurnPage,
    setRuntimeLogLevel,
    setRuntimeLogCapture,
    setSmartStorageEnabled,
    setSmartStorageBudget
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useSettingsStore, import.meta.hot));
}
