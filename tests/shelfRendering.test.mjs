import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';
import { parse, compileScript } from '@vue/compiler-sfc';
import { transform } from 'esbuild';

const { window } = new JSDOM('<div id="app"></div>', { url: 'http://localhost/' });
Object.assign(globalThis, {
  window, document: window.document, Element: window.Element,
  HTMLElement: window.HTMLElement, SVGElement: window.SVGElement, Node: window.Node,
  getComputedStyle: window.getComputedStyle.bind(window),
  requestAnimationFrame: callback => setTimeout(callback, 0), cancelAnimationFrame: clearTimeout
});
window.matchMedia = () => ({ matches: true });
const { computed, createApp, h, nextTick, reactive, ref, shallowRef } = await import('vue');
const require = createRequire(import.meta.url);

class ControlledIntersectionObserver {
  static instances = new Set();
  constructor(callback) {
    this.callback = callback;
    this.targets = new Set();
    ControlledIntersectionObserver.instances.add(this);
  }
  observe(target) { this.targets.add(target); }
  unobserve(target) { this.targets.delete(target); }
  disconnect() { this.targets.clear(); }
  trigger() {
    const entries = [...this.targets].filter(target => target.isConnected)
      .map(target => ({ target, isIntersecting: true }));
    if (entries.length) this.callback(entries, this);
    return entries.length;
  }
}
globalThis.IntersectionObserver = ControlledIntersectionObserver;
window.IntersectionObserver = ControlledIntersectionObserver;

globalThis.shelfRenderingStubs = {
  BookCard: {
    props: ['book', 'selected', 'selecting', 'progress', 'dragging'],
    emits: ['open', 'drag'],
    setup(props, { emit }) {
      return () => h('article', {
        class: 'md-shelf-card', 'data-book-id': props.book.id,
        'data-selected': String(!!props.selected)
      }, h('button', { class: 'md-shelf-open', onClick: () => emit('open', props.book.id, null) }, props.book.title));
    }
  },
  CollectionCard: {
    props: ['collection', 'books', 'selected', 'selecting', 'sortKey', 'touchOver'],
    emits: ['open', 'toggle', 'move'],
    setup(props, { emit }) {
      return () => h('article', {
        class: 'md-shelf-card', 'data-collection-id': props.collection.id,
        'data-selected': String(!!props.selected)
      }, h('button', {
        class: 'md-shelf-open',
        onClick: () => emit(props.selecting ? 'toggle' : 'open', props.collection.id)
      }, props.collection.title));
    }
  },
  MdIcon: { render: () => null },
  MdIconButton: {
    setup(_props, { slots, attrs }) { return () => h('button', attrs, slots.default?.()); }
  },
  ShelfBatchBar: {
    props: ['count', 'allSelected', 'selectAllDisabled'],
    emits: ['select-all', 'cancel'],
    setup(props, { emit }) {
      return () => h('div', {
        'data-selection-count': props.count,
        'data-all-selected': String(!!props.allSelected)
      }, [
        h('button', { 'data-select-all': '', disabled: props.selectAllDisabled, onClick: () => emit('select-all') }, '全选'),
        h('button', { 'data-cancel-selection': '', onClick: () => emit('cancel') }, '取消')
      ]);
    }
  }
};

async function compileBookShelf() {
  const source = await readFile(new URL('../src/components/BookShelf.vue', import.meta.url), 'utf8');
  const { descriptor } = parse(source);
  let compiled = compileScript(descriptor, { id: 'shelf-rendering-test', inlineTemplate: true }).content;
  compiled = compiled.replace(/from ["']vue["']/g, `from '${pathToFileURL(require.resolve('vue')).href}'`);
  for (const [name, replacement] of [
    ["import { useShelfStore } from '../stores/shelf.ts';", 'const useShelfStore = () => globalThis.shelfRenderingStore;'],
    ["import { useShelfDialogs } from '../composables/useShelfDialogs.ts';", 'const useShelfDialogs = () => ({ askShelfDialog: async () => undefined });'],
    ["import { useViewport } from '../composables/useViewport.ts';", 'const useViewport = () => globalThis.shelfRenderingViewport;'],
    ["import { useI18n } from '../composables/useI18n.ts';", 'const useI18n = () => ({ t: (text, values = {}) => text.replace(/\\{(\\d+)\\}/g, (match, index) => String(values[index] ?? match)) });']
  ]) compiled = compiled.replaceAll(name, replacement);
  for (const name of ['BookCard', 'CollectionCard', 'MdIcon', 'MdIconButton', 'ShelfBatchBar']) {
    compiled = compiled.replaceAll(`import ${name} from './${name}.vue';`, `const ${name} = globalThis.shelfRenderingStubs.${name};`);
  }
  for (const file of ['bookTitles', 'collections', 'shelfSections', 'platform', 'nativeImport', 'spring', 'uiScale']) {
    compiled = compiled.replaceAll(`'../services/${file}.ts'`, `'${new URL(`../src/services/${file}.ts`, import.meta.url).href}'`);
  }
  const { code } = await transform(compiled, { loader: 'ts', format: 'esm', target: 'esnext' });
  return (await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`)).default;
}
const BookShelf = await compileBookShelf();

function books(count, prefix = 'book', extra = {}) {
  return Array.from({ length: count }, (_, index) => ({
    id: `${prefix}-${index}`, title: `作品${String(index).padStart(4, '0')}`,
    type: 'novel', format: 'txt', ...extra
  }));
}

function collections(count, ownedBooks = []) {
  return Array.from({ length: count }, (_, index) => ({
    id: `collection-${index}`, title: `书库${String(index).padStart(4, '0')}`,
    bookIds: ownedBooks[index] ? [ownedBooks[index].id] : []
  }));
}

async function flush() { await nextTick(); await nextTick(); }

async function mount({ library = books(250), folders = [], compact = true, activeCollectionId = null, ...initialProps } = {}) {
  ControlledIntersectionObserver.instances.clear();
  const viewport = { isCompact: ref(compact), isTouch: ref(compact) };
  const store = reactive({
    library, collections: folders, activeCollectionId, progressMap: {},
    get collectionsById() { return new Map(this.collections.map(collection => [collection.id, collection])); },
    get branchBooks() { return branchBooks.value; },
    progressInfoFor: () => null
  });
  const branchBooks = computed(() => {
    const byId = new Map(store.library.map(book => [book.id, book]));
    return new Map(store.collections.map(collection => [
      collection.id, collection.bookIds.map(id => byId.get(id)).filter(Boolean)
    ]));
  });
  globalThis.shelfRenderingStore = store;
  globalThis.shelfRenderingViewport = viewport;
  const selectionTarget = document.createElement('div');
  document.body.append(selectionTarget);
  const props = reactive({ books: library, selectionTarget, ...initialProps });
  const component = shallowRef(null);
  const app = createApp({
    render: () => h('main', { 'data-app-scroll': '', style: 'overflow-y: auto;' }, [
      h(BookShelf, { ...props, ref: component })
    ])
  });
  app.mount('#app');
  await flush();
  const main = document.querySelector('main[data-app-scroll]');
  return {
    props, store, viewport, component, main, selectionTarget,
    cards: () => [...main.querySelectorAll('[data-book-id], [data-collection-id]')],
    bookIds: () => [...main.querySelectorAll('[data-book-id]')].map(card => card.dataset.bookId),
    collectionIds: () => [...main.querySelectorAll('[data-collection-id]')].map(card => card.dataset.collectionId),
    async load() {
      const before = main.querySelectorAll('[data-book-id], [data-collection-id]').length;
      const observed = [...ControlledIntersectionObserver.instances].reduce((count, observer) => count + observer.trigger(), 0);
      assert.ok(observed > 0, '尚有未渲染内容时应观察加载哨兵');
      await flush();
      assert.ok(main.querySelectorAll('[data-book-id], [data-collection-id]').length > before, '加载哨兵进入视口后应增加实际挂载卡片');
    },
    async selectAll() {
      component.value.startSelection();
      await flush();
      selectionTarget.querySelector('[data-select-all]').click();
      await flush();
    },
    selectionCount: () => Number(selectionTarget.querySelector('[data-selection-count]')?.dataset.selectionCount),
    cleanup() { app.unmount(); selectionTarget.remove(); ControlledIntersectionObserver.instances.clear(); }
  };
}

async function withShelf(options, run) {
  const shelf = await mount(options);
  try { await run(shelf); } finally { shelf.cleanup(); }
}

test('手机大量书本首屏只挂载24张，接近末尾后按24张递增且顺序完整', () => withShelf({}, async shelf => {
  assert.equal(shelf.cards().length, 24);
  assert.deepEqual(shelf.bookIds(), shelf.store.library.slice(0, 24).map(book => book.id));
  await shelf.load();
  assert.equal(shelf.cards().length, 48);
  assert.deepEqual(shelf.bookIds(), shelf.store.library.slice(0, 48).map(book => book.id));
  while (shelf.cards().length < shelf.store.library.length) await shelf.load();
  assert.deepEqual(shelf.bookIds(), shelf.store.library.map(book => book.id));
  assert.equal(new Set(shelf.bookIds()).size, shelf.store.library.length);
}));

test('桌面维持96张首屏及96张加载步长', () => withShelf({ compact: false }, async shelf => {
  assert.equal(shelf.cards().length, 96);
  await shelf.load();
  assert.equal(shelf.cards().length, 192);
}));

test('加载多页后漫画切小说，即使持续hasFilter也重置首屏与所在滚动容器', () => withShelf({
  library: books(250, 'manga', { type: 'manga', format: 'cbz' }),
  filterKey: 'manga', hasFilter: true
}, async shelf => {
  for (let page = 0; page < 4; page++) await shelf.load();
  assert.equal(shelf.cards().length, 120);
  shelf.main.scrollTop = 1460;
  shelf.props.books = books(250, 'novel');
  shelf.props.filterKey = 'novel';
  await flush();
  assert.equal(shelf.props.hasFilter, true);
  assert.equal(shelf.cards().length, 24);
  assert.equal(shelf.main.scrollTop, 0);
  assert.deepEqual(shelf.bookIds(), books(24, 'novel').map(book => book.id));
}));

test('大量书库卡与书卡共用分页额度，书库全部排在书本之前', () => {
  const standalone = books(100);
  const owned = books(65, 'owned');
  return withShelf({ library: [...standalone, ...owned], folders: collections(65, owned) }, async shelf => {
    assert.equal(shelf.cards().length, 24);
    assert.equal(shelf.collectionIds().length, 24);
    assert.equal(shelf.bookIds().length, 0);
    await shelf.load();
    assert.equal(shelf.cards().length, 48);
    assert.equal(shelf.collectionIds().length, 48);
    await shelf.load();
    assert.equal(shelf.cards().length, 72);
    assert.deepEqual(shelf.collectionIds(), collections(65).map(collection => collection.id));
    assert.deepEqual(shelf.bookIds(), standalone.slice(0, 7).map(book => book.id));
    const kinds = shelf.cards().map(card => card.hasAttribute('data-collection-id') ? 'collection' : 'book');
    assert.deepEqual(kinds, [...Array(65).fill('collection'), ...Array(7).fill('book')]);
    while (shelf.cards().length < 165) await shelf.load();
    assert.equal(shelf.cards().length, 165);
    assert.deepEqual(shelf.bookIds(), standalone.map(book => book.id));
  });
});

test('搜索与排序变化仍会重置已扩大的渲染限额', () => withShelf({}, async shelf => {
  for (const [key, value] of [['query', '作品'], ['sortKey', 'recent']]) {
    await shelf.load();
    await shelf.load();
    assert.equal(shelf.cards().length, 72);
    shelf.props[key] = value;
    await flush();
    assert.equal(shelf.cards().length, 24);
  }
}));

test('收藏包含未挂载及书库内的收藏作品，全选按完整数据计数', () => {
  const library = books(180).map((book, index) => ({ ...book, favorite: index % 2 === 0 }));
  const expected = library.filter(book => book.favorite).map(book => book.id);
  return withShelf({ library, folders: [{ id: 'owned', title: '书库', bookIds: expected.slice(0, 30) }], favoritesOnly: true }, async shelf => {
    assert.equal(shelf.cards().length, 24);
    assert.equal(shelf.collectionIds().length, 0);
    await shelf.selectAll();
    assert.equal(shelf.selectionCount(), 90);
    assert.equal(shelf.selectionTarget.querySelector('[data-all-selected]').dataset.allSelected, 'true');
    while (shelf.bookIds().length < expected.length) await shelf.load();
    assert.deepEqual(shelf.bookIds(), expected);
    assert.equal(shelf.main.querySelectorAll('[data-book-id][data-selected="true"]').length, 90);
    assert.equal(shelf.store.library.length, 180);
  });
});

test('大书库成员筛选保持完整集合，全选和后续分页不受首屏限制', () => {
  const library = books(240);
  const memberIds = library.filter((_, index) => index % 2 === 0).map(book => book.id);
  return withShelf({
    library, folders: [{ id: 'series', title: '系列', bookIds: [...memberIds].reverse() }], activeCollectionId: 'series'
  }, async shelf => {
    assert.equal(shelf.cards().length, 24);
    assert.deepEqual(shelf.bookIds(), memberIds.slice(0, 24));
    await shelf.selectAll();
    assert.equal(shelf.selectionCount(), 120);
    while (shelf.bookIds().length < memberIds.length) await shelf.load();
    assert.deepEqual(shelf.bookIds(), memberIds);
    assert.equal(shelf.main.querySelectorAll('[data-book-id][data-selected="true"]').length, 120);
  });
});

test('切换书库和收藏视图继续重置首屏', () => {
  const library = books(250).map(book => ({ ...book, favorite: true }));
  return withShelf({ library, folders: [{ id: 'series', title: '系列', bookIds: library.slice(0, 150).map(book => book.id) }] }, async shelf => {
    await shelf.load();
    assert.equal(shelf.cards().length, 48);
    shelf.store.activeCollectionId = 'series';
    await flush();
    assert.equal(shelf.cards().length, 24);
    assert.deepEqual(shelf.bookIds(), library.slice(0, 24).map(book => book.id));
    await shelf.load();
    shelf.props.favoritesOnly = true;
    await flush();
    assert.equal(shelf.cards().length, 24);
    assert.equal(shelf.collectionIds().length, 0);
  });
});

test('书库与独立作品尚未全部挂载时全选覆盖全部内容', () => {
  const standalone = books(90);
  const owned = books(50, 'owned');
  return withShelf({ library: [...standalone, ...owned], folders: collections(50, owned) }, async shelf => {
    assert.equal(shelf.cards().length, 24);
    await shelf.selectAll();
    assert.equal(shelf.selectionCount(), 140);
    assert.equal(shelf.selectionTarget.querySelector('[data-all-selected]').dataset.allSelected, 'true');
    while (shelf.cards().length < 140) await shelf.load();
    assert.equal(shelf.main.querySelectorAll('[data-selected="true"]').length, 140);
    assert.deepEqual(shelf.bookIds(), standalone.map(book => book.id));
    shelf.selectionTarget.querySelector('[data-select-all]').click();
    await flush();
    assert.equal(shelf.selectionCount(), 0);
    assert.equal(shelf.main.querySelectorAll('[data-selected="true"]').length, 0);
  });
});
