import test from 'node:test';
import assert from 'node:assert/strict';
import { ref, shallowRef } from 'vue';
import { useShelfBooks } from '../src/composables/useShelfBooks.ts';

function library() {
  return [
    { id: 'z', title: 'Zebra', format: 'txt', type: 'novel' },
    { id: 'a', title: 'Alpha', format: 'cbz', type: 'manga' },
    { id: 'p', title: 'Pdf', format: 'pdf', type: 'manga' },
    { id: 'e', title: 'Epub', format: 'epub', type: 'novel' },
    { id: 'm', title: 'Mobi', format: 'mobi', type: 'novel' },
    { id: 'd', title: 'Draft', format: 'markdown', type: 'novel' },
    { id: 'i', title: 'Images', format: 'images', type: 'manga' }
  ];
}

function setup(initial = library()) {
  const books = shallowRef(initial);
  const category = ref('all');
  const query = ref('');
  const sortKey = ref('title');
  const progress = shallowRef({});
  const visible = useShelfBooks({
    books: () => books.value,
    category: () => category.value,
    query: () => query.value,
    sortKey: () => sortKey.value,
    progress: () => progress.value
  });
  return { books, category, query, sortKey, progress, visible, ids: () => visible.value.map(book => book.id) };
}

test('缓存分类保持书名顺序、格式筛选和PDF归类', () => {
  const shelf = setup();
  const expected = {
    all: ['a', 'd', 'e', 'i', 'm', 'p', 'z'],
    manga: ['a', 'i'], novel: ['d', 'e', 'm', 'z'], other: ['p'],
    cbz: ['a'], epub: ['e'], pdf: ['p'], mobi: ['m'], markdown: ['d'], txt: ['z']
  };
  for (const [category, ids] of Object.entries(expected)) {
    shelf.category.value = category;
    assert.deepEqual(shelf.ids(), ids, category);
  }
  shelf.category.value = 'unknown';
  assert.deepEqual(shelf.ids(), expected.all);
  assert.deepEqual(shelf.books.value.map(book => book.id), ['z', 'a', 'p', 'e', 'm', 'd', 'i']);
});

test('反复切分类复用同一结果，不重新读取书名排序或解析格式', () => {
  let titleReads = 0;
  let formatReads = 0;
  const shelf = setup(library().map(book => ({
    ...book,
    get title() { titleReads++; return book.title; },
    get format() { formatReads++; return book.format; }
  })));
  const all = shelf.visible.value;
  shelf.category.value = 'manga';
  const manga = shelf.visible.value;
  const baseline = [titleReads, formatReads];
  assert.ok(titleReads > 0 && formatReads > 0);
  for (let repeat = 0; repeat < 100; repeat++) {
    for (const category of ['novel', 'manga', 'all', 'txt', 'pdf']) {
      shelf.category.value = category;
      assert.ok(Array.isArray(shelf.visible.value));
    }
  }
  shelf.category.value = 'all';
  assert.equal(shelf.visible.value, all);
  shelf.category.value = 'manga';
  assert.equal(shelf.visible.value, manga);
  assert.deepEqual([titleReads, formatReads], baseline);
});

test('书目新增、删除、改名与更改类型后更新缓存', () => {
  const shelf = setup();
  const original = shelf.visible.value;
  shelf.books.value = [...shelf.books.value, { id: 'b', title: 'Beta', type: 'novel', format: 'txt' }];
  assert.deepEqual(shelf.ids(), ['a', 'b', 'd', 'e', 'i', 'm', 'p', 'z']);
  shelf.books.value = shelf.books.value.filter(book => book.id !== 'a').map(book => book.id === 'z'
    ? { ...book, title: 'Aardvark', type: 'manga' } : book);
  assert.deepEqual(shelf.ids(), ['z', 'b', 'd', 'e', 'i', 'm', 'p']);
  shelf.category.value = 'manga';
  assert.deepEqual(shelf.ids(), ['z', 'i']);
  assert.deepEqual(original.map(book => book.id), ['a', 'd', 'e', 'i', 'm', 'p', 'z']);
});

test('搜索支持中文、作者与拼音，切分类和清空搜索不残留旧结果', () => {
  const shelf = setup([
    { id: 'medicine', title: '药师少女的独语', author: '日向夏', type: 'novel', format: 'epub' },
    { id: 'comic', title: '灌篮高手', author: '井上雄彦', type: 'manga', format: 'cbz' }
  ]);
  for (const query of ['药师', 'yssn', 'rxx', '日向']) {
    shelf.query.value = query;
    shelf.category.value = 'all';
    assert.deepEqual(shelf.ids(), ['medicine']);
    shelf.category.value = 'manga';
    assert.deepEqual(shelf.ids(), []);
    shelf.category.value = 'novel';
    assert.deepEqual(shelf.ids(), ['medicine']);
  }
  shelf.query.value = '  ';
  shelf.category.value = 'manga';
  assert.deepEqual(shelf.ids(), ['comic']);
  shelf.query.value = '不存在的作品';
  assert.deepEqual(shelf.ids(), []);
});

test('进度变化只在按阅读时间排序时重排，分类切换不丢阅读顺序', () => {
  const shelf = setup();
  const titleOrder = shelf.visible.value;
  shelf.progress.value = { z: { updatedAt: 100 }, a: { updatedAt: 50 } };
  assert.equal(shelf.visible.value, titleOrder);
  shelf.sortKey.value = 'progress';
  assert.deepEqual(shelf.ids(), ['z', 'a', 'p', 'e', 'm', 'd', 'i']);
  shelf.category.value = 'novel';
  assert.deepEqual(shelf.ids(), ['z', 'e', 'm', 'd']);
  shelf.progress.value = { z: { updatedAt: 100 }, e: { updatedAt: 200 } };
  assert.deepEqual(shelf.ids(), ['e', 'z', 'm', 'd']);
  shelf.sortKey.value = 'title';
  assert.deepEqual(shelf.ids(), ['d', 'e', 'm', 'z']);
});

test('最近导入顺序保留原书目次序，切回书名后重新排序', () => {
  const shelf = setup();
  shelf.sortKey.value = 'recent';
  assert.deepEqual(shelf.ids(), ['z', 'a', 'p', 'e', 'm', 'd', 'i']);
  shelf.category.value = 'novel';
  assert.deepEqual(shelf.ids(), ['z', 'e', 'm', 'd']);
  shelf.sortKey.value = 'title';
  assert.deepEqual(shelf.ids(), ['d', 'e', 'm', 'z']);
});

test('普通书架和收藏数据源切换后独立更新分类缓存', () => {
  const books = shallowRef(library().map(book => ({ ...book, favorite: ['a', 'z'].includes(book.id) })));
  const favorites = ref(false);
  const category = ref('all');
  const visible = useShelfBooks({
    books: () => favorites.value ? books.value.filter(book => book.favorite) : books.value,
    category: () => category.value, query: () => '', sortKey: () => 'title', progress: () => ({})
  });
  assert.equal(visible.value.length, 7);
  favorites.value = true;
  assert.deepEqual(visible.value.map(book => book.id), ['a', 'z']);
  category.value = 'novel';
  assert.deepEqual(visible.value.map(book => book.id), ['z']);
  books.value = books.value.map(book => ({ ...book, favorite: book.id === 'e' }));
  assert.deepEqual(visible.value.map(book => book.id), ['e']);
  favorites.value = false;
  assert.deepEqual(visible.value.map(book => book.id), ['d', 'e', 'm', 'z']);
});
