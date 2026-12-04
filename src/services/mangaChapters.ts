/* ============================================================================
   HOMURA · 漫画分章
   ----------------------------------------------------------------------------
   漫画压缩包/图片文件夹常常按「第01话/001.png」「第1卷/第2话/01.png」这样分目录
   存放。旧实现把全部图片拍平成一个页面数组，选目录里只有页码，没法按话跳转。
   这里只根据图片路径推导章节边界，不改图片顺序，也不读图片内容：
   - 找出所有图片路径的「共同起点」之后的第一级目录，作为章目录；
   - 章目录为空（全部平铺）时整本算一章；
   - 给每页补 chapterIndex / chapterTitle，并给出章节首帧的页码。
   ========================================================================== */

import { matchChapterHeading } from './chapterSplit.ts';

export interface MangaChapter {
  title: string;
  /** 本章第一页在全书中的 0-based 下标 */
  startIndex: number;
  pageCount: number;
  [key: string]: unknown;
}

export interface MangaPageChapterRef {
  chapterIndex: number;
  chapterTitle: string;
}

// 卷目录：第一卷 / 第1卷 / Vol.2 / Volume 3
const VOLUME_DIR = /^(?:第\s*[0-9０-９零〇一二三四五六七八九十百千万两]+\s*卷|(?:vol|volume)\.?\s*[0-9]+\b)/i;
// 文件名里的章节标记：「第01话」「第1章」「Ch.5」「Chapter 2」「卷一」。
const CHAPTER_IN_FILENAME = new RegExp(
  '(?:第\\s*[0-9０-９零〇一二三四五六七八九十百千万两]{1,8}\\s*[章节卷回话集篇幕部]'
  + '|(?:chapter|chap|ch|ep|episode|vol|volume)\\s*\\.?\\s*[0-9]{1,4}'
  + '|[0-9]{1,4}\\s*(?:话|章|回))',
  'i'
);
// 纯页码文件名：「001」「01-002」「page_3」这类不构成章节。
const PURE_PAGE_FILENAME = /^(?:p|page|img|image|scan)?[\s_\-.]*[0-9]{1,5}(?:[\s_\-.]*[0-9]{1,5})?$/i;

// 明确不是章目录的常见资源目录。
const RESOURCE_DIR = /^(?:image|images|img|images?|pic|pics|picture|pictures|scan|scans|raw|raws|data|assets|resources|source|__macosx|\.ds_store)$/i;

function normalizePath(path: string): string {
  return String(path || '').replace(/\\/g, '/').replace(/^\.\//, '').trim();
}

function splitDirs(path: string): string[] {
  const parts = normalizePath(path).split('/').filter(Boolean);
  parts.pop(); // 去掉文件名本身
  return parts;
}

/** 目录名是否像一个章节名（用于多级目录时挑出真正的那一层）。 */
function looksLikeChapterDir(name: string): boolean {
  if (!name) return false;
  if (VOLUME_DIR.test(name)) return true;
  return matchChapterHeading(name) !== null;
}

function fileBaseName(path: string): string {
  const name = normalizePath(path).split('/').pop() || '';
  return name.replace(/\.[^.]+$/, '');
}

/**
 * 压缩包根目录平铺时：每个文件名就是一个章节（第01话.png、第一章.jpg、Ch3.webp）。
 * 多页漫画常见「每话一个目录」或「001.jpg 这样的纯页码」，这两种都不在这里分章：
 * - 目录分章在上层已经处理；
 * - 全是纯页码文件名时分章没有意义，返回 null。
 */
function deriveChaptersFromFileNames(paths: string[]): MangaChapter[] | null {
  const bases = paths.map(fileBaseName);
  if (bases.some(base => !base)) return null;
  const chapterish = bases.filter(base => CHAPTER_IN_FILENAME.test(base));
  // 必须大多数文件名都带章节标记，否则就是普通图片，不硬分。
  if (chapterish.length < 2 || chapterish.length < bases.length * 0.6) return null;
  // 纯页码文件名一律不分章。
  if (bases.every(base => PURE_PAGE_FILENAME.test(base))) return null;

  const chapters: MangaChapter[] = [];
  let current: MangaChapter | null = null;
  bases.forEach((base, index) => {
    const title = base.trim();
    if (!current || current.title !== title) {
      current = { title, startIndex: index, pageCount: 0 };
      chapters.push(current);
    }
    current.pageCount += 1;
  });
  // 全部图片挤在同一话里（只有 1 个有效名字）就不算分章。
  return chapters.length > 1 ? chapters : null;
}

/**
 * 根据图片路径推导章节。
 * @param paths 已按阅读顺序排好的图片路径
 */
export function deriveMangaChapters(paths: string[]): MangaChapter[] {
  if (!paths.length) return [];
  const dirLists = paths.map(splitDirs);

  // 所有路径共同的目录前缀长度。
  let commonDepth = Math.min(...dirLists.map(dirs => dirs.length));
  for (let depth = 0; depth < commonDepth; depth++) {
    const first = dirLists[0][depth];
    if (!dirLists.every(dirs => dirs[depth] === first)) {
      commonDepth = depth;
      break;
    }
  }

  const candidateAt = (depth: number): string[] | null => {
    const names = dirLists.map(dirs => dirs[depth]);
    // 该层必须是所有图片都有的目录，并且不能全是同一个目录名（否则只是外层包装）。
    if (names.some(name => !name)) return null;
    const unique = Array.from(new Set(names));
    if (unique.length <= 1) return null;
    return names;
  };

  const depths = Math.max(...dirLists.map(dirs => dirs.length));
  let chapterNames: string[] | null = null;
  let chapterDepth = -1;

  if (depths > commonDepth) {
    // 从共同前缀之后的第一层开始；若这一层全是「卷一」这类卷目录，再往下看一层。
    for (let depth = commonDepth; depth < depths; depth++) {
      const names = candidateAt(depth);
      if (!names) continue;
      // 第一层明显是资源目录（Image/ 之类）时跳过。
      if (depth === commonDepth && names.every(name => RESOURCE_DIR.test(name))) continue;
      chapterNames = names;
      chapterDepth = depth;
      // 该层是卷目录且下一层还分目录时，优先用下一层当章。
      const allVolumes = names.every(name => VOLUME_DIR.test(name));
      const next = allVolumes ? candidateAt(depth + 1) : null;
      if (next) {
        chapterNames = next;
        chapterDepth = depth + 1;
      }
      break;
    }
    // 完全没有可识别的层级时，如果存在看起来像章名的目录，优先用它。
    if (!chapterNames) {
      for (let depth = commonDepth; depth < depths; depth++) {
        const names = candidateAt(depth);
        if (names && names.some(looksLikeChapterDir)) {
          chapterNames = names;
          chapterDepth = depth;
          break;
        }
      }
    }
  }

  if (!chapterNames) {
    // 压缩包根目录平铺、每个文件就是一话时（第01话.png / 第02话.jpg），按文件名分章。
    const byName = deriveChaptersFromFileNames(paths);
    if (byName) return byName;
    return [{ title: '', startIndex: 0, pageCount: paths.length }];
  }

  // 多卷共用一个压缩包时，各卷的「第01话」会重名：把卷目录拼进章名区分，
  // 并让同名的章在合并时也按卷边界切开。
  const volumeNames = chapterDepth > commonDepth ? dirLists.map(dirs => dirs[chapterDepth - 1]) : null;
  if (volumeNames && volumeNames.every(Boolean) && volumeNames.some(name => VOLUME_DIR.test(name))) {
    chapterNames = chapterNames.map((name, index) => {
      const volume = volumeNames[index];
      return VOLUME_DIR.test(name) ? name : `${volume} · ${name}`;
    });
  }

  const chapters: MangaChapter[] = [];
  let current: MangaChapter | null = null;
  chapterNames.forEach((name, index) => {
    if (!current || current.title !== name) {
      current = { title: name, startIndex: index, pageCount: 0 };
      chapters.push(current);
    }
    current.pageCount += 1;
  });
  return chapters;
}

/**
 * 给每张图补上所属章节；章名都用「第 N 话」这类可读标题，
 * 找不到章节目录时返回空数组，调用方保持原样（不伪造章节）。
 */
export function assignMangaChapters(paths: string[]): {
  chapters: MangaChapter[];
  pageChapters: MangaPageChapterRef[];
} {
  const chapters = deriveMangaChapters(paths);
  if (chapters.length <= 1) {
    return { chapters: [], pageChapters: [] };
  }
  const pageChapters: MangaPageChapterRef[] = [];
  chapters.forEach((chapter, chapterIndex) => {
    for (let i = 0; i < chapter.pageCount; i++) {
      pageChapters[chapter.startIndex + i] = {
        chapterIndex,
        chapterTitle: chapter.title
      };
    }
  });
  return { chapters, pageChapters };
}

/**
 * 打开书时的按章装载计划：只把当前一章的页交给阅读器。
 * 长条漫画可达数千页（单图 960x4011），整本装进会话会让条漫一次渲染全部图片。
 * @returns 需要切章时返回 { chapterIndex, totalChapters, pageItems }；否则返回 null 表示按整本读。
 */
export function planMangaChapterLoad(
  book: { type?: string; chapters?: unknown[] | null; pageItems?: unknown[] | null },
  savedChapterIndex?: number | null
): { chapterIndex: number; totalChapters: number; pageItems: unknown[] } | null {
  if (book?.type !== 'manga') return null;
  const chapters = (book.chapters || []) as Array<{ startIndex?: number; pageCount?: number }>;
  const all = (book.pageItems || []) as unknown[];
  if (chapters.length <= 1 || !all.length) return null;
  // 章节表必须与页数自洽，否则宁可整本读也不要切出空章。
  const valid = chapters.every(chapter => (
    Number.isFinite(Number(chapter.startIndex))
    && Number(chapter.pageCount) > 0
    && Number(chapter.startIndex) + Number(chapter.pageCount) <= all.length
  ));
  if (!valid) return null;
  const saved = Number(savedChapterIndex);
  const index = Number.isInteger(saved) && saved >= 0 && saved < chapters.length ? saved : 0;
  const chapter = chapters[index];
  const start = Number(chapter.startIndex);
  const count = Number(chapter.pageCount);
  return {
    chapterIndex: index,
    totalChapters: chapters.length,
    pageItems: all.slice(start, start + count)
  };
}
