import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { JSDOM } from 'jsdom';

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.endsWith('?url')) {
      return { url: 'data:text/javascript,export default "test-worker"', shortCircuit: true };
    }
    return nextResolve(specifier, context);
  }
});

const { window } = new JSDOM('<div id="app"></div>', { url: 'http://localhost/' });
Object.assign(globalThis, {
  window, document: window.document,
  Element: window.Element, HTMLElement: window.HTMLElement, SVGElement: window.SVGElement
});

const { createPinia, setActivePinia } = await import('pinia');
const { useReaderStore } = await import('../src/stores/reader.ts');

function freshReader() {
  setActivePinia(createPinia());
  return useReaderStore();
}

// 三章小说：0-1 页第一章、2-4 页第二章、5 页第三章。
function novelPages() {
  return [
    { pageNumber: 1, chapterIndex: 0, chapterTitle: '第一章' },
    { pageNumber: 2, chapterIndex: 0, chapterTitle: '第一章' },
    { pageNumber: 3, chapterIndex: 1, chapterTitle: '第二章' },
    { pageNumber: 4, chapterIndex: 1, chapterTitle: '第二章' },
    { pageNumber: 5, chapterIndex: 1, chapterTitle: '第二章' },
    { pageNumber: 6, chapterIndex: 2, chapterTitle: '第三章' }
  ];
}

function mount(reader, pages, index = 0) {
  // jumpToPage 首行要求有当前书籍，否则会静默返回。
  reader.currentBook = { id: 'nav-test', type: 'novel', title: '导航测试', chapters: [{ title: '第一章' }, { title: '第二章' }, { title: '第三章' }] };
  reader.activePages = pages;
  reader.currentIndex = index;
}

test('章节导航给出前一章与后一章的首末页', () => {
  const reader = freshReader();
  mount(reader, novelPages(), 3);
  const nav = reader.chapterNav;
  assert.equal(nav.chapterIndex, 1);
  assert.equal(nav.start, 2);
  assert.equal(nav.end, 4);
  assert.equal(nav.prevStart, 0);
  assert.equal(nav.nextStart, 5);
  assert.equal(nav.title, '第二章');
  assert.equal(reader.canGoToPrevChapter, true);
  assert.equal(reader.canGoToNextChapter, true);
});

test('第一章没有上一章，最后一章没有下一章', () => {
  const reader = freshReader();
  mount(reader, novelPages(), 0);
  assert.equal(reader.chapterNav.prevStart, null);
  assert.equal(reader.chapterNav.nextStart, 2);
  assert.equal(reader.canGoToPrevChapter, false);
  assert.equal(reader.canGoToNextChapter, true);

  reader.currentIndex = 5;
  assert.equal(reader.chapterNav.prevStart, 2);
  assert.equal(reader.chapterNav.nextStart, null);
  assert.equal(reader.canGoToPrevChapter, true);
  assert.equal(reader.canGoToNextChapter, false);
});

test('没有章节信息的页面不显示章节导航', () => {
  const reader = freshReader();
  mount(reader, [{ pageNumber: 1 }, { pageNumber: 2 }, { pageNumber: 3 }], 1);
  assert.equal(reader.chapterNav, null);
  assert.equal(reader.canGoToPrevChapter, false);
  assert.equal(reader.canGoToNextChapter, false);
  assert.equal(reader.goToPrevChapter(), false);
  assert.equal(reader.goToNextChapter(), false);
});

test('只有一章时两个方向都不可用', () => {
  const reader = freshReader();
  const pages = [0, 1, 2].map(index => ({ pageNumber: index + 1, chapterIndex: 0, chapterTitle: '唯一一章' }));
  mount(reader, pages, 1);
  assert.equal(reader.canGoToPrevChapter, false);
  assert.equal(reader.canGoToNextChapter, false);
});

test('章节切换真的把阅读位置移到目标章首页', () => {
  const reader = freshReader();
  mount(reader, novelPages(), 3);
  assert.equal(reader.goToNextChapter(), true);
  assert.equal(reader.currentIndex, 5, '下一章应落在第三章首页');
  assert.equal(reader.goToPrevChapter(), true);
  assert.equal(reader.currentIndex, 2, '上一章应落在第二章首页');
  assert.equal(reader.goToPrevChapter(), true);
  assert.equal(reader.currentIndex, 0, '再回上一章应落在第一章首页');
  assert.equal(reader.goToPrevChapter(), false, '已是第一章，上一章不可用');
});

test('漫画按话分章后同样能前后切换', () => {
  const reader = freshReader();
  const pages = [
    { chapterIndex: 0, chapterTitle: '第01话' },
    { chapterIndex: 0, chapterTitle: '第01话' },
    { chapterIndex: 1, chapterTitle: '第02话' },
    { chapterIndex: 2, chapterTitle: '第03话' }
  ];
  mount(reader, pages, 1);
  assert.equal(reader.chapterNav.title, '第01话');
  assert.equal(reader.chapterNav.nextStart, 2);
  reader.currentIndex = 2;
  assert.equal(reader.chapterNav.prevStart, 0);
  assert.equal(reader.chapterNav.nextStart, 3);
});
