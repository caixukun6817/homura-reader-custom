import { onBeforeUnmount, watch, type Ref } from 'vue';

const INTENT_DISTANCE = 8;
const HORIZONTAL_RATIO = 1.2;
const HOLD_DELAY = 420;
const EDGE_INSET = 24;
const IGNORE_TARGET = 'input, textarea, select, a, [contenteditable]:not([contenteditable="false"]), [role="slider"], [data-shelf-no-swipe], .md-segmented, button:not(.md-shelf-open)';

interface ShelfSwipeOptions {
  value: Ref<string>;
  values: readonly string[];
  enabled: () => boolean;
  context?: () => unknown;
}

interface SwipeState {
  identifier: number;
  x: number;
  y: number;
  startedAt: number;
  scrollTop: number;
  holdSensitive: boolean;
  horizontal: boolean;
}

export function useShelfSwipe(targetRef: { value: HTMLElement | null }, options: ShelfSwipeOptions) {
  let target: HTMLElement | null = null;
  let state: SwipeState | null = null;
  let suppressClick = false;
  let clickTimer: number | null = null;

  function clearClickGuard() {
    suppressClick = false;
    if (clickTimer !== null) window.clearTimeout(clickTimer);
    clickTimer = null;
  }

  function reset() {
    state = null;
    clearClickGuard();
  }

  function canSwipe() {
    return options.enabled() && !!target && options.values.includes(options.value.value)
      && !target.closest('[inert]') && !document.body.classList.contains('md-touch-dragging')
      && !document.querySelector('dialog[open]');
  }

  function onTouchStart(event: TouchEvent) {
    reset();
    if (!canSwipe() || event.defaultPrevented || event.touches.length !== 1) return;
    if (event.target instanceof Element && event.target.closest(IGNORE_TARGET)) return;
    const touch = event.touches[0];
    const left = target!.getBoundingClientRect().left;
    const width = target!.getBoundingClientRect().width || target!.clientWidth || window.innerWidth;
    // 两侧边缘留给 Android 系统返回手势。
    if (touch.clientX < left + EDGE_INSET || touch.clientX > left + width - EDGE_INSET) return;
    state = {
      identifier: touch.identifier,
      x: touch.clientX,
      y: touch.clientY,
      startedAt: event.timeStamp,
      scrollTop: target!.scrollTop,
      holdSensitive: event.target instanceof Element && !!event.target.closest('.md-shelf-open, [data-book-id]'),
      horizontal: false
    };
  }

  function onTouchMove(event: TouchEvent) {
    if (!state) return;
    if (!canSwipe() || event.defaultPrevented || event.touches.length !== 1) {
      state = null;
      return;
    }
    const touch = event.touches[0];
    if (touch.identifier !== state.identifier) { state = null; return; }
    const horizontal = Math.abs(touch.clientX - state.x);
    const vertical = Math.abs(touch.clientY - state.y);
    if (!state.horizontal) {
      if ((state.holdSensitive && event.timeStamp - state.startedAt >= HOLD_DELAY)
        || (vertical >= 12 && vertical > horizontal * HORIZONTAL_RATIO)) {
        state = null;
        return;
      }
      if (horizontal < INTENT_DISTANCE || horizontal < vertical * HORIZONTAL_RATIO) return;
      state.horizontal = true;
    }
    if (event.cancelable) event.preventDefault();
  }

  function onTouchEnd(event: TouchEvent) {
    const swipe = state;
    state = null;
    if (!swipe || !canSwipe() || event.defaultPrevented || event.touches.length) return;
    const touch = Array.from(event.changedTouches).find(item => item.identifier === swipe.identifier);
    if (!touch) return;
    const dx = touch.clientX - swipe.x;
    const dy = touch.clientY - swipe.y;
    const horizontal = Math.abs(dx);
    const elapsed = Math.max(1, event.timeStamp - swipe.startedAt);
    if (!swipe.horizontal && (horizontal < INTENT_DISTANCE || horizontal < Math.abs(dy) * HORIZONTAL_RATIO
      || (swipe.holdSensitive && elapsed >= HOLD_DELAY))) return;
    if (Math.abs(target!.scrollTop - swipe.scrollTop) > 16) return;
    if (event.cancelable) event.preventDefault();
    const width = target!.getBoundingClientRect().width || target!.clientWidth || window.innerWidth;
    const threshold = Math.min(56, Math.max(32, width * 0.09));
    const flick = horizontal >= 20 && horizontal / elapsed >= 0.35;
    if ((horizontal >= threshold || flick) && horizontal >= Math.abs(dy) * HORIZONTAL_RATIO) {
      const index = options.values.indexOf(options.value.value) + (dx < 0 ? 1 : -1);
      const next = options.values[index];
      if (next !== undefined) options.value.value = next;
    }
    // 即使距离不足或已到首尾，横拖结束也不能误触封面上的阅读按钮。
    suppressClick = true;
    clickTimer = window.setTimeout(clearClickGuard, 420);
  }

  function onTouchCancel() { state = null; }

  function onScroll() {
    if (state && Math.abs((target?.scrollTop ?? 0) - state.scrollTop) > 16) state = null;
  }

  function onAdditionalTouch(event: TouchEvent) {
    if (event.touches.length > 1) state = null;
  }

  function onClick(event: MouseEvent) {
    if (!suppressClick || event.detail === 0) return;
    clearClickGuard();
    event.preventDefault();
    event.stopPropagation();
  }

  function onVisibilityChange() {
    if (document.hidden) reset();
  }

  function unbind() {
    target?.removeEventListener('touchstart', onTouchStart);
    target?.removeEventListener('touchmove', onTouchMove, true);
    target?.removeEventListener('touchend', onTouchEnd);
    target?.removeEventListener('touchcancel', onTouchCancel);
    target?.removeEventListener('click', onClick, true);
    target?.removeEventListener('scroll', onScroll);
    window.removeEventListener('touchstart', onAdditionalTouch);
    window.removeEventListener('blur', reset);
    window.removeEventListener('resize', reset);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    reset();
    target = null;
  }

  watch(() => targetRef.value, element => {
    unbind();
    if (!element) return;
    target = element;
    target.addEventListener('touchstart', onTouchStart, { passive: true });
    target.addEventListener('touchmove', onTouchMove, { passive: false, capture: true });
    target.addEventListener('touchend', onTouchEnd, { passive: false });
    target.addEventListener('touchcancel', onTouchCancel, { passive: true });
    target.addEventListener('click', onClick, true);
    target.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('touchstart', onAdditionalTouch, { passive: true });
    window.addEventListener('blur', reset);
    window.addEventListener('resize', reset);
    document.addEventListener('visibilitychange', onVisibilityChange);
  }, { immediate: true, flush: 'post' });

  watch(() => [options.enabled(), options.value.value, options.context?.()], reset, { flush: 'sync' });
  onBeforeUnmount(unbind);
}
