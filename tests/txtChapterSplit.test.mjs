import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';

// parsers.ts 间接引用 pdf.js 的 ?url worker，node 不认，替换成假地址。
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

const { parseTxtFile } = await import('../src/services/parsers.ts');
const { matchChapterHeading } = await import('../src/services/chapterSplit.ts');

function txtFile(text, name = '测试.txt') {
  return new File([text], name, { type: 'text/plain' });
}

async function titlesOf(text) {
  const book = await parseTxtFile(txtFile(text));
  return book.chapters.map(chapter => chapter.title);
}

test('中文网文常见标题格式都能切章', async () => {
  const text = [
    '第一章 开端', '正文一。',
    '第1章 继续', '正文二。',
    '第一百二十三章 尾声', '正文三。'
  ].join('\n');
  assert.deepEqual(await titlesOf(text), ['第一章 开端', '第1章 继续', '第一百二十三章 尾声']);
});

test('装饰符、全角空格、括号包裹与卷章混排都不影响切章', async () => {
  const text = [
    '★第一章 开端', '正文。',
    '【第二章】发展', '正文。',
    '〔第3话〕相遇', '正文。',
    '第一章\u3000全角空格', '正文。',
    '第二卷 风起', '正文。'
  ].join('\n');
  assert.deepEqual(await titlesOf(text), [
    '★第一章 开端', '【第二章】发展', '〔第3话〕相遇', '第一章 全角空格', '第二卷 风起'
  ]);
});

test('番外、序章、上部这类无序号标题也单独成章', async () => {
  const text = [
    '序章', '序章正文。',
    '上部 风起', '上部正文。',
    '番外一', '番外正文。',
    '尾声', '尾声正文。'
  ].join('\n');
  assert.deepEqual(await titlesOf(text), ['序章', '上部 风起', '番外一', '尾声']);
});

test('阿拉伯序号与英文章节按分隔符识别，正文里的孤立数字不当标题', async () => {
  const text = [
    '1. 开端', '正文。',
    '12、发展', '正文。',
    'Chapter 13: Dawn', '正文。',
    '2024', '正文里的年份不能被当成章节。',
    '他翻到第3页。', '正文。'
  ].join('\n');
  assert.deepEqual(await titlesOf(text), ['1. 开端', '12、发展', 'Chapter 13: Dawn']);
});

test('标题前有前言时，前言落成以文件名为标题的首章', async () => {
  const book = await parseTxtFile(txtFile('这是前言。\n第一章 开端\n正文。', '我的小说.txt'));
  assert.deepEqual(book.chapters.map(chapter => chapter.title), ['我的小说', '第一章 开端']);
});

test('首个标题就是第一行时，不产生「开始」占位章', async () => {
  const book = await parseTxtFile(txtFile('第一章 开端\n正文。\n第二章 发展\n正文。'));
  assert.deepEqual(book.chapters.map(chapter => chapter.title), ['第一章 开端', '第二章 发展']);
});

test('长章节不会按段落数被拆成多个同名章节', async () => {
  // 旧实现每 60 段强制切一次，目录里会出现 4 个「第1章」。
  const paragraphs = Array.from({ length: 200 }, (_, i) => `第一章的第 ${i + 1} 段正文。`);
  const book = await parseTxtFile(txtFile(
    ['第1章：水上激情乐园(上)', ...paragraphs, '第2章', '第二章正文。'].join('\n'),
    '长章测试.txt'
  ));
  assert.deepEqual(book.chapters.map(chapter => chapter.title), ['第1章：水上激情乐园(上)', '第2章']);
  assert.equal(book.chapters[0].htmlContent.match(/<p>/g).length, 200);
});

test('完全没有标题的文件整篇算一章，不伪造章节', async () => {
  const paragraphs = Array.from({ length: 130 }, (_, i) => `第 ${i + 1} 段正文。`);
  const book = await parseTxtFile(txtFile(paragraphs.join('\n'), '无标题.txt'));
  assert.equal(book.chapters.length, 1);
  assert.equal(book.chapters[0].title, '无标题');
});

test('正文句子不会被误判成章节标题', () => {
  for (const line of [
    '第一章的写作手法很特别，作者用了大量笔墨描写环境。',
    '第一章就说明了一切。',
    '我读过第一章，觉得还不错，作者文笔细腻。',
    '2024',
    '1',
    '这是一个普通的句子。',
    '。'.repeat(60)
  ]) {
    assert.equal(matchChapterHeading(line), null, line);
  }
});
