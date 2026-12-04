import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body><div id="app"></div></body></html>', { pretendToBeVisual: true });
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  Element: dom.window.Element,
  HTMLElement: dom.window.HTMLElement,
  SVGElement: dom.window.SVGElement,
  Node: dom.window.Node,
  getComputedStyle: dom.window.getComputedStyle.bind(dom.window)
});
window.matchMedia = () => ({ matches: false });
const { createApp, defineComponent, h, nextTick, shallowRef, ref } = await import('vue');
const { useShelfSwipe } = await import('../src/composables/useShelfSwipe.ts');
const { useScrollBounce } = await import('../src/composables/useScrollBounce.ts');

async function mount({ bounce = false, initial = 'all' } = {}) {
  const value = ref(initial);
  const enabled = ref(true);
  const context = ref('root');
  let opened = 0;
  const app = createApp(defineComponent({
    setup() {
      const root = shallowRef(null);
      if (bounce) useScrollBounce(root);
      useShelfSwipe(root, { value, values: ['all', 'manga', 'novel'], enabled: () => enabled.value, context: () => context.value });
      return () => h('main', { ref: root }, [
        h('button', { class: 'md-shelf-open', onClick: () => { opened++; } }, '书封'),
        h('button', { id: 'tool' }, '操作'),
        h('input', { id: 'field' }),
        h('div', { id: 'blank' }, '留白')
      ]);
    }
  }));
  app.mount('#app');
  await nextTick();
  const root = document.querySelector('main');
  Object.defineProperties(root, {
    clientWidth: { value: 390 },
    clientHeight: { value: 500 },
    scrollHeight: { value: 1000 }
  });
  root.scrollTop = 100;
  return { root, value, enabled, context, book: root.querySelector('.md-shelf-open'), get opened() { return opened; }, cleanup: () => app.unmount() };
}

function touch(target, type, x = 200, y = 200, options = {}) {
  const point = { identifier: 1, clientX: x, clientY: y };
  const event = new window.Event(type, { bubbles: true, cancelable: options.cancelable ?? true });
  Object.defineProperties(event, {
    touches: { value: options.touches ?? (type === 'touchend' || type === 'touchcancel' ? [] : [point]) },
    changedTouches: { value: [point] }
  });
  if (options.timeStamp !== undefined) Object.defineProperty(event, 'timeStamp', { value: options.timeStamp });
  if (options.prevented) event.preventDefault();
  target.dispatchEvent(event);
  return event;
}

function swipe(target, dx = -110, options = {}) {
  const x = options.x ?? 220;
  const y = options.y ?? 200;
  const startedAt = performance.now();
  const duration = options.duration ?? 180;
  touch(target, 'touchstart', x, y, { timeStamp: startedAt });
  const move = touch(target, 'touchmove', x + dx, y, { timeStamp: startedAt + duration / 2 });
  const end = touch(target, 'touchend', x + dx, y, { timeStamp: startedAt + duration });
  return { move, end };
}

function click(target, detail = 1) {
  const event = new window.MouseEvent('click', { bubbles: true, cancelable: true, detail });
  target.dispatchEvent(event);
  return event;
}

async function withShelf(run, options) {
  const shelf = await mount(options);
  try { await run(shelf); } finally { shelf.cleanup(); }
}

test('左滑依次进入全部、漫画、小说，右滑按相反顺序返回', () => withShelf(shelf => {
  swipe(shelf.book);
  assert.equal(shelf.value.value, 'manga');
  swipe(shelf.book);
  assert.equal(shelf.value.value, 'novel');
  swipe(shelf.book, 110);
  assert.equal(shelf.value.value, 'manga');
  swipe(shelf.book, 110);
  assert.equal(shelf.value.value, 'all');
}));

test('首尾不循环，边界横拖也不会误开书本', () => withShelf(shelf => {
  swipe(shelf.book, 110);
  assert.equal(shelf.value.value, 'all');
  assert.equal(click(shelf.book).defaultPrevented, true);
  shelf.value.value = 'novel';
  swipe(shelf.book);
  assert.equal(shelf.value.value, 'novel');
  assert.equal(click(shelf.book).defaultPrevented, true);
  assert.equal(shelf.opened, 0);
}));

test('正常轻点保留阅读，短横拖不切分类且不误开书', () => withShelf(shelf => {
  touch(shelf.book, 'touchstart');
  touch(shelf.book, 'touchend');
  click(shelf.book);
  assert.equal(shelf.opened, 1);
  swipe(shelf.book, -25);
  assert.equal(shelf.value.value, 'all');
  assert.equal(click(shelf.book).defaultPrevented, true);
  assert.equal(shelf.opened, 1);
}));

test('滑动后的误点击被吞掉，新一次触摸恢复阅读，键盘点击始终保留', () => withShelf(shelf => {
  swipe(shelf.book);
  assert.equal(click(shelf.book, 0).defaultPrevented, false);
  assert.equal(shelf.opened, 1);
  assert.equal(click(shelf.book).defaultPrevented, true);
  swipe(shelf.book);
  touch(shelf.book, 'touchstart');
  touch(shelf.book, 'touchend');
  assert.equal(click(shelf.book).defaultPrevented, false);
  assert.equal(shelf.opened, 2);
}));

test('竖向滚动及先竖后横不切分类，也不阻止原生滚动', () => withShelf(shelf => {
  touch(shelf.book, 'touchstart', 200, 200);
  assert.equal(touch(shelf.book, 'touchmove', 204, 250).defaultPrevented, false);
  touch(shelf.book, 'touchmove', 80, 250);
  touch(shelf.book, 'touchend', 80, 250);
  assert.equal(shelf.value.value, 'all');
  touch(shelf.book, 'touchstart', 200, 200);
  touch(shelf.book, 'touchmove', 130, 260);
  touch(shelf.book, 'touchend', 130, 260);
  assert.equal(shelf.value.value, 'all');
}));

test('双指加入和系统取消都会作废已识别的横向手势', () => withShelf(shelf => {
  touch(shelf.book, 'touchstart');
  touch(shelf.book, 'touchmove', 100, 200);
  touch(document.body, 'touchstart', 100, 200, { touches: [{ identifier: 1, clientX: 100, clientY: 200 }, { identifier: 2, clientX: 250, clientY: 200 }] });
  touch(shelf.book, 'touchend', 100, 200);
  assert.equal(shelf.value.value, 'all');
  touch(shelf.book, 'touchstart');
  touch(shelf.book, 'touchmove', 100, 200);
  touch(shelf.book, 'touchcancel', 100, 200);
  touch(shelf.book, 'touchend', 100, 200);
  assert.equal(shelf.value.value, 'all');
}));

test('普通按钮与输入框保留自身手势，书封按钮可以切换', () => withShelf(shelf => {
  for (const target of [shelf.root.querySelector('#tool'), shelf.root.querySelector('#field')]) {
    assert.equal(swipe(target).move.defaultPrevented, false);
    assert.equal(shelf.value.value, 'all');
  }
  assert.equal(swipe(shelf.book).move.defaultPrevented, true);
  assert.equal(shelf.value.value, 'manga');
}));

test('停用、切换书库或外部分类变更后松手不执行旧手势', () => withShelf(shelf => {
  for (const invalidate of [() => { shelf.enabled.value = false; }, () => { shelf.context.value = 'child'; }, () => { shelf.value.value = 'manga'; }]) {
    shelf.enabled.value = true;
    shelf.context.value = 'root';
    shelf.value.value = 'all';
    touch(shelf.book, 'touchstart');
    touch(shelf.book, 'touchmove', 100, 200);
    invalidate();
    const expected = shelf.value.value;
    touch(shelf.book, 'touchend', 100, 200);
    assert.equal(shelf.value.value, expected);
  }
}));

test('长按后才开始拖动时让给书封原有操作', () => withShelf(shelf => {
  touch(shelf.book, 'touchstart', 200, 200, { timeStamp: 0 });
  assert.equal(touch(shelf.book, 'touchmove', 100, 200, { timeStamp: 430 }).defaultPrevented, false);
  touch(shelf.book, 'touchend', 100, 200, { timeStamp: 450 });
  assert.equal(shelf.value.value, 'all');
}));

test('屏幕两侧边缘开始的滑动留给系统返回', () => withShelf(shelf => {
  for (const [x, dx] of [[10, 110], [380, -110]]) {
    assert.equal(swipe(shelf.book, dx, { x }).move.defaultPrevented, false);
    assert.equal(shelf.value.value, 'all');
  }
}));

test('弹层、书本拖拽及其他处理器已消费的触摸不切分类', () => withShelf(shelf => {
  const dialog = document.createElement('dialog');
  dialog.setAttribute('open', '');
  document.body.append(dialog);
  swipe(shelf.book);
  assert.equal(shelf.value.value, 'all');
  dialog.remove();
  document.body.classList.add('md-touch-dragging');
  swipe(shelf.book);
  document.body.classList.remove('md-touch-dragging');
  assert.equal(shelf.value.value, 'all');
  touch(shelf.book, 'touchstart');
  touch(shelf.book, 'touchmove', 100, 200, { prevented: true });
  touch(shelf.book, 'touchend', 100, 200);
  assert.equal(shelf.value.value, 'all');
}));

test('书架滚动回弹与横滑共存，顶部下拉不会切换分类', () => withShelf(shelf => {
  assert.equal(swipe(shelf.book).move.defaultPrevented, true);
  assert.equal(shelf.value.value, 'manga');
  shelf.root.scrollTop = 0;
  touch(shelf.book, 'touchstart', 200, 200);
  assert.equal(touch(shelf.book, 'touchmove', 202, 250).defaultPrevented, true);
  assert.match(shelf.root.style.transform, /translate3d/);
  touch(shelf.book, 'touchend', 202, 250);
  assert.equal(shelf.value.value, 'manga');
}, { bounce: true }));

test('滚动、窗口失焦与尺寸改变会取消尚未完成的横滑', () => withShelf(shelf => {
  for (const [target, type] of [[shelf.root, 'scroll'], [window, 'blur'], [window, 'resize']]) {
    touch(shelf.book, 'touchstart');
    touch(shelf.book, 'touchmove', 100, 200);
    if (type === 'scroll') shelf.root.scrollTop += 40;
    target.dispatchEvent(new window.Event(type));
    touch(shelf.book, 'touchend', 100, 200);
    assert.equal(shelf.value.value, 'all');
  }
}));

test('快速划动没有中间事件或中间位移很小时仍按松手位置切换', () => withShelf(shelf => {
  for (const hasMove of [false, true]) {
    shelf.value.value = 'all';
    touch(shelf.book, 'touchstart', 220, 200, { timeStamp: 0 });
    if (hasMove) assert.equal(touch(shelf.book, 'touchmove', 216, 201, { timeStamp: 20 }).defaultPrevented, false);
    touch(shelf.book, 'touchend', 164, 206, { timeStamp: 80 });
    assert.equal(shelf.value.value, 'manga');
    assert.equal(click(shelf.book).defaultPrevented, true);
  }
}));

test('短距离快速甩动可以切分类，缓慢短拖仍保留距离门槛', () => withShelf(shelf => {
  swipe(shelf.book, -25, { duration: 250 });
  assert.equal(shelf.value.value, 'all');
  swipe(shelf.book, -25, { duration: 45 });
  assert.equal(shelf.value.value, 'manga');
}));

test('正常短横滑用较小距离触发，不必在手机上拖过大半张封面', () => withShelf(shelf => {
  swipe(shelf.book, -40, { duration: 300 });
  assert.equal(shelf.value.value, 'manga');
}));

test('不可取消的移动事件不丢弃最终横滑', () => withShelf(shelf => {
  touch(shelf.book, 'touchstart', 220, 200);
  assert.equal(touch(shelf.book, 'touchmove', 120, 205, { cancelable: false }).defaultPrevented, false);
  touch(shelf.book, 'touchend', 110, 207);
  assert.equal(shelf.value.value, 'manga');
}));

test('没有实际位移的迟到滚动事件不打断横滑', () => withShelf(shelf => {
  touch(shelf.book, 'touchstart');
  touch(shelf.book, 'touchmove', 100, 200);
  shelf.root.dispatchEvent(new window.Event('scroll'));
  touch(shelf.book, 'touchend', 100, 200);
  assert.equal(shelf.value.value, 'manga');
}));

test('顶部轻微下偏后横滑可接管回弹，不留下纵向位移或误开书', () => withShelf(shelf => {
  shelf.root.scrollTop = 0;
  touch(shelf.book, 'touchstart', 200, 200);
  assert.equal(touch(shelf.book, 'touchmove', 198, 206).defaultPrevented, true);
  assert.match(shelf.root.style.transform, /translate3d/);
  assert.equal(touch(shelf.book, 'touchmove', 170, 207).defaultPrevented, true);
  assert.equal(shelf.root.style.transform, '');
  touch(shelf.book, 'touchend', 150, 210);
  assert.equal(shelf.value.value, 'manga');
  assert.equal(click(shelf.book).defaultPrevented, true);
  assert.equal(shelf.opened, 0);
}, { bounce: true }));

test('未达到书封长按时限的移动可识别，空白区域等待不误判长按', () => withShelf(shelf => {
  touch(shelf.book, 'touchstart', 200, 200, { timeStamp: 0 });
  touch(shelf.book, 'touchmove', 100, 200, { timeStamp: 380 });
  touch(shelf.book, 'touchend', 90, 200, { timeStamp: 400 });
  assert.equal(shelf.value.value, 'manga');
  const blank = shelf.root.querySelector('#blank');
  touch(blank, 'touchstart', 200, 200, { timeStamp: 0 });
  touch(blank, 'touchmove', 100, 200, { timeStamp: 800 });
  touch(blank, 'touchend', 90, 200, { timeStamp: 900 });
  assert.equal(shelf.value.value, 'novel');
}));

test('卸载移除手势和点击拦截，不留下旧分类修改', async () => {
  const shelf = await mount();
  swipe(shelf.book);
  shelf.cleanup();
  swipe(shelf.book);
  assert.equal(shelf.value.value, 'manga');
  assert.equal(click(shelf.book).defaultPrevented, false);
});
