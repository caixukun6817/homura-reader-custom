import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import JSZip from 'jszip';

// parsers / cbz 间接引用 pdf.js 的 ?url worker，node 不认，替换成假地址。
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.endsWith('?url')) {
      return {
        url: 'data:text/javascript,' + encodeURIComponent('export default "fake-worker.mjs";'),
        shortCircuit: true
      };
    }
    return nextResolve(specifier, context);
  }
});

const { deriveMangaChapters, assignMangaChapters, planMangaChapterLoad } = await import('../src/services/mangaChapters.ts');
const { parseCbzFileLazy } = await import('../src/services/cbzParser.ts');
const { buildActivePages } = await import('../src/services/pagination.ts');

async function makeCbz(entries) {
  const zip = new JSZip();
  for (const [name, content] of Object.entries(entries)) {
    zip.file(name, content);
  }
  return zip.generateAsync({ type: 'blob' });
}

test('按话分目录的压缩包切出章节，并给每页标注章节', () => {
  const chapters = deriveMangaChapters([
    '第01话/001.png', '第01话/002.png',
    '第02话/001.png',
    '第03话/001.png', '第03话/002.png', '第03话/003.png'
  ]);
  assert.deepEqual(chapters.map(c => [c.title, c.startIndex, c.pageCount]), [
    ['第01话', 0, 2],
    ['第02话', 2, 1],
    ['第03话', 3, 3]
  ]);
});

test('压缩包根目录平铺、每个文件是一话时按文件名分章', () => {
  const paths = Array.from({ length: 12 }, (_, i) => `第${String(i + 1).padStart(2, '0')}话.png`);
  const chapters = deriveMangaChapters(paths);
  assert.equal(chapters.length, 12);
  assert.equal(chapters[0].title, '第01话');
  assert.equal(chapters[11].title, '第12话');
});

test('文件名带章名副标题时整条文件名作为章名', () => {
  const chapters = deriveMangaChapters(['第01话 冒险.png', '第02话 相遇.jpg', 'Ch.03.webp']);
  assert.deepEqual(chapters.map(c => c.title), ['第01话 冒险', '第02话 相遇', 'Ch.03']);
});

test('纯页码文件名不会被硬分成章节', () => {
  assert.deepEqual(deriveMangaChapters(['001.jpg', '002.jpg', '003.jpg']).map(c => c.title), ['']);
  assert.deepEqual(deriveMangaChapters(['p1.png', 'p2.png', 'page_3.png']).map(c => c.title), ['']);
  assert.deepEqual(deriveMangaChapters(['001-001.jpg', '001-002.jpg']).map(c => c.title), ['']);
});

test('目录分章优先于文件名分章，每话多图不会按页拆章', () => {
  const paths = ['第1话/001.png', '第1话/002.png', '第2话/001.png', '第2话/002.png'];
  const chapters = deriveMangaChapters(paths);
  assert.deepEqual(chapters.map(c => [c.title, c.pageCount]), [['第1话', 2], ['第2话', 2]]);
});

test('只有一话的文件名不构成多章', () => {
  assert.deepEqual(deriveMangaChapters(['第01话.png']).map(c => c.title), ['']);
});

test('ch00001 这类紧凑编号目录名也算章节', () => {
  const paths = ['金家杂货店/ch00001/0001.webp', '金家杂货店/ch00001/0002.webp',
    '金家杂货店/ch00002/0001.webp', '金家杂货店/ch00003/0001.webp'];
  const chapters = deriveMangaChapters(paths);
  assert.deepEqual(chapters.filter(c => c.title).map(c => [c.title, c.pageCount]), [
    ['ch00001', 2], ['ch00002', 1], ['ch00003', 1]
  ]);
});

test('多卷共包时章名带卷前缀，同名章节不混淆', () => {
  const chapters = deriveMangaChapters([
    '第1卷/第01话/001.png',
    '第1卷/第02话/001.png',
    '第2卷/第01话/001.png'
  ]);
  assert.deepEqual(chapters.map(c => c.title), [
    '第1卷 · 第01话', '第1卷 · 第02话', '第2卷 · 第01话'
  ]);
});

test('平铺没有子目录时不分章', () => {
  assert.equal(deriveMangaChapters(['001.png', '002.png', '003.png']).length, 1);
  const assigned = assignMangaChapters(['001.png', '002.png']);
  assert.deepEqual(assigned.chapters, []);
  assert.deepEqual(assigned.pageChapters, []);
});

test('只有一层书名包装目录时不分章，资源目录也不当章节', () => {
  assert.deepEqual(deriveMangaChapters(['漫画名/001.png', '漫画名/002.png']).map(c => c.pageCount), [2]);
  const chapters = deriveMangaChapters(['Image/A/001.png', 'Image/B/001.png']);
  assert.deepEqual(chapters.map(c => c.title), ['A', 'B']);
});

test('CBZ 解析结果带上 chapters，页项带 chapterIndex', async () => {
  const blob = await makeCbz({
    '第01话/001.png': 'a',
    '第01话/002.png': 'b',
    '第02话/001.png': 'c'
  });
  const book = await parseCbzFileLazy(new File([blob], '漫画.cbz'));
  assert.equal(book.pageCount, 3);
  assert.deepEqual(book.chapters.map(c => c.title), ['第01话', '第02话']);
  assert.deepEqual(book.pageItems.map(item => item.chapterIndex), [0, 0, 1]);
  assert.deepEqual(book.pageItems.map(item => item.chapterTitle), ['第01话', '第01话', '第02话']);
});

test('平铺 CBZ 不伪造章节字段', async () => {
  const blob = await makeCbz({ '001.png': 'a', '002.png': 'b' });
  const book = await parseCbzFileLazy(new File([blob], '平铺.cbz'));
  assert.equal(book.chapters, null);
  assert.deepEqual(book.pageItems.map(item => item.chapterIndex), [undefined, undefined]);
});

test('漫画激活页继承 pageItem 的章节信息', () => {
  const book = {
    type: 'manga',
    pageItems: [
      { chapterIndex: 0, chapterTitle: '第01话' },
      { chapterIndex: 0, chapterTitle: '第01话' },
      { chapterIndex: 1, chapterTitle: '第02话' }
    ]
  };
  const pages = buildActivePages(book, { direction: 'ltr' }, null);
  assert.deepEqual(pages.map(page => page.chapterIndex), [0, 0, 1]);
  assert.deepEqual(pages.map(page => page.chapterTitle), ['第01话', '第01话', '第02话']);
});

test('无章节信息的漫画页保持原样', () => {
  const book = { type: 'manga', pageItems: [{}, {}] };
  const pages = buildActivePages(book, { direction: 'ltr' }, null);
  assert.deepEqual(pages.map(page => 'chapterIndex' in page), [false, false]);
});

test('打开书时只装载当前一章，不把整本页塞进会话', () => {
  const all = Array.from({ length: 2615 }, (_, i) => ({ nativeIndex: i }));
  const chapters = [
    { title: 'ch00001', startIndex: 0, pageCount: 184 },
    { title: 'ch00002', startIndex: 184, pageCount: 171 },
    { title: 'ch00003', startIndex: 355, pageCount: 141 }
  ];
  const plan = planMangaChapterLoad({ type: 'manga', chapters, pageItems: all }, 0);
  assert.equal(plan.chapterIndex, 0);
  assert.equal(plan.totalChapters, 3);
  assert.equal(plan.pageItems.length, 184, '只装载第一章');
  assert.equal(plan.pageItems[0].nativeIndex, 0);
  assert.equal(plan.pageItems.at(-1).nativeIndex, 183);
});

test('按保存的章节恢复，章内页数与起点正确', () => {
  const all = Array.from({ length: 500 }, (_, i) => ({ nativeIndex: i }));
  const chapters = [
    { title: 'A', startIndex: 0, pageCount: 200 },
    { title: 'B', startIndex: 200, pageCount: 150 },
    { title: 'C', startIndex: 350, pageCount: 150 }
  ];
  const plan = planMangaChapterLoad({ type: 'manga', chapters, pageItems: all }, 1);
  assert.equal(plan.chapterIndex, 1);
  assert.equal(plan.pageItems.length, 150);
  assert.equal(plan.pageItems[0].nativeIndex, 200);
});

test('单章、无章节、章节表与页数不符时按整本读', () => {
  const all = Array.from({ length: 10 }, (_, i) => ({ nativeIndex: i }));
  assert.equal(planMangaChapterLoad({ type: 'manga', chapters: [{ startIndex: 0, pageCount: 10 }], pageItems: all }, 0), null);
  assert.equal(planMangaChapterLoad({ type: 'manga', chapters: null, pageItems: all }, 0), null);
  assert.equal(planMangaChapterLoad({ type: 'novel', chapters: [{ startIndex: 0, pageCount: 5 }], pageItems: all }, 0), null);
  // 章节表越界：宁可整本读，也不切出空页
  assert.equal(planMangaChapterLoad({ type: 'manga', chapters: [{ startIndex: 0, pageCount: 5 }, { startIndex: 8, pageCount: 9 }], pageItems: all }, 0), null);
});
