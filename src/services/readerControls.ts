/* ============================================================================
   HOMURA · 阅读操作偏好与单击 / 双击协调
   ========================================================================== */

export type ReaderControlAction = 'auto' | 'previous' | 'next' | 'toolbar' | 'toc' | 'settings' | 'preview' | 'none';
export type ReaderTapZone = 'left' | 'center' | 'right';
export type ReaderControlBookType = 'novel' | 'manga';

export interface ReaderControls {
  tapLeft: ReaderControlAction;
  tapCenter: ReaderControlAction;
  tapRight: ReaderControlAction;
  doubleTap: ReaderControlAction;
  swipeTurnPage: boolean;
  pinchZoom: boolean;
  tapIllustrationPreview: boolean;
  previewDoubleTapZoom: boolean;
  swipeDownClose: boolean;
  pinchClose: boolean;
}

const ACTIONS: readonly ReaderControlAction[] = ['auto', 'previous', 'next', 'toolbar', 'toc', 'settings', 'preview', 'none'];
const ACTION_KEYS = ['tapLeft', 'tapCenter', 'tapRight', 'doubleTap'] as const;
const SWITCH_KEYS = ['swipeTurnPage', 'pinchZoom', 'tapIllustrationPreview', 'previewDoubleTapZoom', 'swipeDownClose', 'pinchClose'] as const;

export function defaultReaderControls(bookType: ReaderControlBookType): ReaderControls {
  return {
    tapLeft: 'auto',
    tapCenter: 'auto',
    tapRight: 'auto',
    doubleTap: bookType === 'manga' ? 'preview' : 'none',
    swipeTurnPage: true,
    pinchZoom: true,
    tapIllustrationPreview: true,
    previewDoubleTapZoom: true,
    swipeDownClose: true,
    pinchClose: true
  };
}

export function normalizeReaderControls(value: unknown, bookType: ReaderControlBookType): ReaderControls {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
  const result = defaultReaderControls(bookType);
  for (const key of ACTION_KEYS) {
    const action = source[key] as ReaderControlAction;
    if (ACTIONS.includes(action) && (key !== 'doubleTap' || action !== 'auto')) result[key] = action;
  }
  for (const key of SWITCH_KEYS) {
    if (typeof source[key] === 'boolean') result[key] = source[key];
  }
  return result;
}

export function readerTapAction(controls: ReaderControls, zone: ReaderTapZone, inverted = false): Exclude<ReaderControlAction, 'auto'> {
  const action = controls[zone === 'left' ? 'tapLeft' : zone === 'right' ? 'tapRight' : 'tapCenter'];
  if (action !== 'auto') return action;
  if (zone === 'center') return 'toolbar';
  return (zone === 'right') !== inverted ? 'next' : 'previous';
}

export const READER_DOUBLE_TAP_MS = 280;
const DOUBLE_TAP_DISTANCE = 32;

interface ReaderTapIntent {
  x: number;
  y: number;
  scope: string;
  single: () => void;
  double?: () => void;
}

interface TapClock {
  now: () => number;
  schedule: (callback: () => void, delay: number) => unknown;
  clear: (handle: unknown) => void;
}

export function createReaderTapRecognizer(clock: TapClock = {
  now: () => Date.now(),
  schedule: (callback, delay) => setTimeout(callback, delay),
  clear: handle => clearTimeout(handle as ReturnType<typeof setTimeout>)
}) {
  let pending: { intent: ReaderTapIntent; time: number; timer: unknown } | null = null;

  function cancel() {
    const previous = pending;
    pending = null;
    if (previous) clock.clear(previous.timer);
  }

  function tap(intent: ReaderTapIntent) {
    const previous = pending;
    const now = clock.now();
    const double = !!intent.double && !!previous?.intent.double
      && previous.intent.scope === intent.scope
      && now - previous.time <= READER_DOUBLE_TAP_MS
      && Math.hypot(intent.x - previous.intent.x, intent.y - previous.intent.y) <= DOUBLE_TAP_DISTANCE;
    cancel();
    if (double) {
      intent.double!();
      return;
    }
    if (previous) previous.intent.single();
    if (!intent.double) {
      intent.single();
      return;
    }
    const entry = { intent, time: now, timer: undefined as unknown };
    pending = entry;
    entry.timer = clock.schedule(() => {
      if (pending !== entry) return;
      pending = null;
      intent.single();
    }, READER_DOUBLE_TAP_MS);
  }

  return { tap, cancel };
}
