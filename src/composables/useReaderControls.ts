/* ============================================================================
   HOMURA · 阅读画布操作分发
   ----------------------------------------------------------------------------
   翻页与条漫共用点击映射；双击成立前不提交单击，避免先翻页再预览。
   ========================================================================== */

import { computed, onBeforeUnmount, onMounted, watch } from 'vue';
import type { useReaderStore } from '../stores/reader.ts';
import type { useSettingsStore } from '../stores/settings.ts';
import type { useUiStore } from '../stores/ui.ts';
import { createReaderTapRecognizer, readerTapAction, type ReaderControlAction, type ReaderTapZone } from '../services/readerControls.ts';
import { readerTapZone } from '../services/readerGestures.ts';
import { readerImageAtPoint, shouldOpenPreviewOnTap, type ReaderImagePreviewTarget } from '../services/readerImagePreview.ts';
import { isAndroid } from '../services/platform.ts';
import { logRuntimeOperation } from '../services/runtimeLogs.ts';

interface ReaderControlsOptions {
  root: () => HTMLElement | null | undefined;
  blocked?: () => boolean;
  turnPage?: (forward: boolean, originY: number) => void;
}

export function useReaderControls(
  reader: ReturnType<typeof useReaderStore>,
  ui: ReturnType<typeof useUiStore>,
  settings: ReturnType<typeof useSettingsStore>,
  options: ReaderControlsOptions
) {
  const controls = computed(() => settings.getReaderControls(reader.currentBook?.type === 'manga' ? 'manga' : 'novel'));
  const recognizer = createReaderTapRecognizer();
  const cancelTap = recognizer.cancel;

  function canRun() {
    return !!reader.currentBook && !reader.openingBook && !ui.readerDrawerOpen && !options.blocked?.()
      && !document.querySelector('dialog[open]');
  }

  function tap(x: number, y: number, bounds: Pick<DOMRect, 'left' | 'top' | 'width'>, pointerType = 'touch') {
    if (!canRun()) { cancelTap(); return; }
    const book = reader.currentBook;
    const direction = reader.layoutConfig.direction;
    const zone = readerTapZone(x - bounds.left, bounds.width) as ReaderTapZone;
    const config = controls.value;
    const zoneAction = config[zone === 'left' ? 'tapLeft' : zone === 'right' ? 'tapRight' : 'tapCenter'];
    const target = isAndroid ? readerImageAtPoint(options.root(), x, y) : null;
    let singleAction = readerTapAction(config, zone, reader.isNavigationInverted());
    if (zoneAction === 'auto' && config.tapIllustrationPreview && target && !target.isMangaImage
      && (direction === 'vertical' || shouldOpenPreviewOnTap(target, x, bounds.left, bounds.width))) {
      singleAction = 'preview';
    }
    const doubleAction = config.doubleTap;
    const doubleEnabled = doubleAction !== 'none' && (doubleAction !== 'preview' || !!target);

    function run(action: ReaderControlAction) {
      if (!canRun() || reader.currentBook !== book || reader.layoutConfig.direction !== direction) return;
      switch (action) {
        case 'previous':
        case 'next':
          if (options.turnPage) options.turnPage(action === 'next', y - bounds.top);
          else if (action === 'next') reader.goNextPage();
          else reader.goPrevPage();
          break;
        case 'toolbar':
          logRuntimeOperation('切换阅读工具栏');
          ui.toggleChrome();
          break;
        case 'toc': ui.openToc(); break;
        case 'settings': ui.openSettings(); break;
        case 'preview':
          if (target && previewStillMatches(target, x, y)) ui.openImagePreview(target);
          break;
      }
    }

    recognizer.tap({
      x, y,
      scope: JSON.stringify([book?.id, reader.currentIndex, direction, zone, pointerType, doubleAction === 'preview' ? target?.src : null]),
      single: () => run(singleAction),
      double: doubleEnabled ? () => run(doubleAction) : undefined
    });
  }

  function previewStillMatches(target: ReaderImagePreviewTarget, x: number, y: number) {
    const current = readerImageAtPoint(options.root(), x, y);
    // 图片节点可能被翻页缓冲复用，不能让旧点击打开另一页。
    return current?.src === target.src && current.sourceEl === target.sourceEl;
  }

  watch(() => [reader.currentBook?.id, reader.currentBook?.type, reader.currentIndex, reader.openingBook,
    reader.layoutConfig.direction, reader.transitionStyle, ui.readerDrawerOpen, controls.value], cancelTap, { deep: true, flush: 'sync' });

  function onVisibilityChange() {
    if (document.hidden) cancelTap();
  }
  onMounted(() => {
    window.addEventListener('blur', cancelTap);
    window.addEventListener('resize', cancelTap);
    window.addEventListener('scroll', cancelTap, true);
    document.addEventListener('visibilitychange', onVisibilityChange);
  });
  onBeforeUnmount(() => {
    cancelTap();
    window.removeEventListener('blur', cancelTap);
    window.removeEventListener('resize', cancelTap);
    window.removeEventListener('scroll', cancelTap, true);
    document.removeEventListener('visibilitychange', onVisibilityChange);
  });

  return { controls, tap, cancelTap };
}
