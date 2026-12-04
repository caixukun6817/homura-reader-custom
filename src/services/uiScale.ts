/* ============================================================================
   HOMURA · 界面缩放与布局坐标
   ========================================================================== */

export const UI_SCALE_KEY = 'homura_ui_scale';
export const UI_SCALE_MIN = 75;
export const UI_SCALE_MAX = 125;
export const UI_SCALE_STEP = 5;
export const UI_SCALE_DEFAULT = 100;

export function normalizeUiScale(value: unknown): number {
  if ((typeof value !== 'number' && typeof value !== 'string') || value === '') return UI_SCALE_DEFAULT;
  const number = Number(value);
  return Number.isFinite(number)
    ? Math.min(UI_SCALE_MAX, Math.max(UI_SCALE_MIN, Math.round(number / UI_SCALE_STEP) * UI_SCALE_STEP))
    : UI_SCALE_DEFAULT;
}

export function readUiScale(): number {
  try {
    return normalizeUiScale(localStorage.getItem(UI_SCALE_KEY));
  } catch {
    return UI_SCALE_DEFAULT;
  }
}

export function applyUiScale(value: number) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const scale = normalizeUiScale(value) / 100;
  root.style.setProperty('--homura-ui-scale', String(scale));
  for (const columns of [3, 4, 5, 6, 8]) {
    root.style.setProperty(`--homura-ui-columns-${columns}`, String(Math.max(2, Math.round(columns / scale))));
  }
}

// 指针和 DOMRect 使用屏幕坐标，offset / scroll / CSS 位移使用缩放前的布局坐标。
export function elementUiScale(element: Element | null): number {
  if (!element) return 1;
  const nativeZoom = (element as Element & { currentCSSZoom?: number }).currentCSSZoom;
  if (typeof nativeZoom === 'number' && nativeZoom > 0) return nativeZoom;
  let scale = 1;
  for (let node: Element | null = element; node; node = node.parentElement) {
    const zoom = parseFloat(node.ownerDocument?.defaultView?.getComputedStyle(node).getPropertyValue('zoom') || (node as HTMLElement).style?.zoom || '');
    if (Number.isFinite(zoom) && zoom > 0) scale *= zoom;
  }
  return scale;
}
