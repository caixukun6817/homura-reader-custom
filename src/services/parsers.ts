/* ============================================================================
   HOMURA · 格式解析
   ----------------------------------------------------------------------------
   EPUB / CBZ / ZIP / TXT / Markdown / PDF 的懒加载解析，统一输出书架可用的
   书籍对象；以及把散装图片按文件夹分组生成漫画书的 buildImageFolderBooks。
   ========================================================================== */

import type { Book } from '../types.ts';
import { escapeHtml } from './utils.ts';
import { decodeTxtBytesAsync } from './textEncoding.ts';
import { splitMarkdownChapters } from './markdown.ts';
import { matchChapterHeading } from './chapterSplit.ts';
import { assignMangaChapters } from './mangaChapters.ts';
import { parseMobiFileData, parseMobiRangeSource } from './mobi.ts';
import type { RangeSource } from './webdavBooks.ts';
import { openPdfDocument, createPdfPageItems, renderPdfCoverBlob, destroyPdfDocument } from './pdf.ts';
import { readPdfOutline } from './pdfOutline.ts';
import { parseEpubFile } from './epubParser.ts';
import {
  clearNativeArchiveBookCache,
  closeNativeArchive
} from './nativeArchive.ts';
import { removeNativeBookDir } from './nativeStorage.ts';

export { parseCbzFileLazy, parseCbzNativeArchive } from './cbzParser.ts';

// 同名书被跳过时还未入架，及时释放解析阶段创建的位图 URL 与 PDF worker。
export async function discardParsedBook(book: Book) {
  const urls = new Set<unknown>([book.cover, ...((book.resourceUrls as unknown[]) || []), ...((book.pageItems as unknown[]) || []).map((item) => (item as { url?: unknown }).url)]);
  for (const url of urls) {
    if (typeof url === 'string' && url.startsWith('blob:')) URL.revokeObjectURL(url);
  }
  if (book.nativeArchiveId) {
    await closeNativeArchive(book.nativeArchiveId).catch(() => {});
    await clearNativeArchiveBookCache(book.nativeArchiveId).catch(() => {});
  }
  if (book.nativeArchiveStaged) {
    await removeNativeBookDir(book.id).catch(() => {});
  }
  try {
    await destroyPdfDocument(book.pdfDoc);
  } catch (err) {
    console.warn('[HOMURA] 释放跳过的 PDF 失败', err);
  }
}

// ---- EPUB 解析：章节正文 + 图片型 EPUB 自动转漫画 ----
// ---- CBZ / ZIP 解析：压缩包内图片按自然序排列 ----
// ---- TXT / Markdown 解析：按章节标题切分 ----

export async function parseEpubFileLazy(file: File, options: Record<string, unknown> = {}) {
  try {
    return await parseEpubFile(file, options);
  } catch (err) {
    console.error(err);
    return null;
  }
}

// ---- PDF：每页按需渲染成位图，直接复用漫画渲染管道 ----

export async function parsePdfFileLazy(file: File, signal?: AbortSignal) {
  let pdfDoc: Awaited<ReturnType<typeof openPdfDocument>> | null = null;
  let coverUrl: string | null = null;
  try {
    pdfDoc = await openPdfDocument(file, signal);
    const pageCount = pdfDoc.numPages || 0;
    if (pageCount === 0) throw new Error('PDF 中没有可显示的页面');

    const coverBlob = await renderPdfCoverBlob(pdfDoc);
    coverUrl = URL.createObjectURL(coverBlob as Blob);
    const outline = await readPdfOutline(pdfDoc);

    return {
      id: 'pdf_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      type: 'manga',
      format: 'pdf',
      title: file.name.replace(/\.pdf$/i, ''),
      cover: coverUrl,
      coverBlob: coverBlob,
      pdfDoc: pdfDoc,
      outline,
      pageItems: createPdfPageItems(pdfDoc, pageCount),
      pageCount: pageCount
    };
  } catch (err) {
    if (coverUrl) URL.revokeObjectURL(coverUrl);
    if (pdfDoc) await destroyPdfDocument(pdfDoc).catch(() => {});
    if (!signal?.aborted) console.error(err);
    return null;
  }
}

const MAX_TXT_SINGLE_LINE_CHARS = 16_000;

function splitOversizedLine(line: string): string[] {
  if (line.length <= MAX_TXT_SINGLE_LINE_CHARS) return [line];
  const parts: string[] = [];
  let cursor = 0;
  while (cursor < line.length) {
    let end = Math.min(cursor + MAX_TXT_SINGLE_LINE_CHARS, line.length);
    if (end < line.length) {
      const slice = line.slice(cursor, end);
      const breakAt = Math.max(slice.lastIndexOf('。'), slice.lastIndexOf('！'), slice.lastIndexOf('？'), slice.lastIndexOf('. '), slice.lastIndexOf(' '));
      if (breakAt > MAX_TXT_SINGLE_LINE_CHARS * 0.5) end = cursor + breakAt + 1;
    }
    const piece = line.slice(cursor, end).trim();
    if (piece) parts.push(piece);
    cursor = end;
  }
  return parts;
}

export async function parseTxtFile(txtFile: File) {
  try {
    const rawText = await decodeTxtBytesAsync(await txtFile.arrayBuffer());
    const lines = rawText.split(/\r\n?|\n/).map((l) => l.trim()).filter(Boolean).flatMap(splitOversizedLine);
    const title = txtFile.name.replace(/\.[^.]+$/, '');
    const chapters: { title: string; htmlContent: string }[] = [];
    // 首个标题出现前若没有正文，就不产生「开始」占位章；标题本身也不会被吞。
    let currentChapTitle: string | null = null;
    let currentParagraphs: string[] = [];

    const flushChapter = () => {
      if (currentParagraphs.length === 0) return;
      chapters.push({
        title: currentChapTitle ?? title,
        htmlContent: currentParagraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('')
      });
      currentParagraphs = [];
    };

    for (const line of lines) {
      const heading = matchChapterHeading(line);
      if (heading) {
        flushChapter();
        currentChapTitle = heading.title;
        continue;
      }
      currentParagraphs.push(line);
    }
    flushChapter();
    if (chapters.length === 0) chapters.push({ title, htmlContent: '<p>（空文件）</p>' });

    return {
      id: 'txt_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      type: 'novel',
      format: 'txt',
      title,
      cover: null,
      coverBlob: null,
      chapters,
      pageCount: chapters.length
    };
  } catch (err) {
    console.warn('[HOMURA] TXT 文件读取失败', err);
    return null;
  }
}

// ---- Markdown：按一/二级标题切章，正文交给 marked 转 HTML ----

export async function parseMarkdownFile(mdFile: File) {
  try {
    const rawText = (await decodeTxtBytesAsync(await mdFile.arrayBuffer())).replace(/\r\n?/g, '\n');
    const title = mdFile.name.replace(/\.[^.]+$/, '');
    const chapters = splitMarkdownChapters(rawText, title);

    return {
      id: 'md_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      type: 'novel',
      format: 'markdown',
      title: title,
      cover: null,
      coverBlob: null,
      chapters: chapters,
      pageCount: chapters.length
    };
  } catch (err) {
    console.warn('[HOMURA] Markdown 文件读取失败', err);
    return null;
  }
}

// ---- MOBI：PalmDOC 解压 + 正文净化，输出小说管道可用的章节 ----

export async function parseMobiRangeLazy(source: RangeSource, fileName: string) {
  try {
    const fallbackTitle = fileName.replace(/\.(mobi|prc|azw)$/i, '');
    const data = await parseMobiRangeSource(source, fallbackTitle);
    let coverBlob = data.coverBlob;
    if (!coverBlob && data.type === 'manga') {
      const first = data.pages.find(page => page.start != null && page.end != null);
      if (first && first.start != null && first.end != null) {
        coverBlob = new Blob([await source.read(first.start, first.end) as BlobPart], { type: first.mime || '' });
      }
    }
    const coverUrl = coverBlob ? URL.createObjectURL(coverBlob) : null;

    if (data.type === 'manga' && data.pages.length > 0) {
      const pageItems = data.pages.map(page => ({
        zipEntry: page.start != null && page.end != null
          ? {
            async: async () => new Blob(
              [await source.read(page.start as number, page.end as number) as BlobPart],
              { type: page.mime || '' }
            )
          }
          : null,
        alt: page.alt || '',
        url: null
      }));
      return {
        id: 'mobi_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        type: 'manga',
        format: 'mobi',
        title: data.title,
        cover: coverUrl,
        coverBlob,
        pageItems,
        pageCount: pageItems.length,
        readingDirection: data.readingDirection,
        resourceUrls: []
      };
    }

    return {
      id: 'mobi_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      type: 'novel',
      format: 'mobi',
      title: data.title,
      cover: coverUrl,
      coverBlob,
      chapters: data.chapters,
      resourceUrls: data.resourceUrls,
      pageCount: data.chapters.length
    };
  } catch (err) {
    console.error(err);
    return null;
  }
}

export async function parseMobiFileLazy(file: File) {
  try {
    const fallbackTitle = file.name.replace(/\.(mobi|prc|azw)$/i, '');
    const data = await parseMobiFileData(file, fallbackTitle);
    let coverBlob = data.coverBlob;
    if (!coverBlob && data.type === 'manga') {
      const first = data.pages.find(page => page.start != null);
      if (first && first.start != null && first.end != null) coverBlob = file.slice(first.start, first.end, first.mime || '');
    }
    const coverUrl = coverBlob ? URL.createObjectURL(coverBlob) : null;

    if (data.type === 'manga' && data.pages.length > 0) {
      const pageItems = data.pages.map(page => ({
        mobiFile: file,
        mobiRange: page.start == null ? null : [page.start, page.end],
        mobiMime: page.mime || '',
        alt: page.alt || '',
        url: null
      }));
      return {
        id: 'mobi_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        type: 'manga',
        format: 'mobi',
        title: data.title,
        cover: coverUrl,
        coverBlob,
        pageItems,
        pageCount: pageItems.length,
        readingDirection: data.readingDirection,
        resourceUrls: []
      };
    }

    return {
      id: 'mobi_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      type: 'novel',
      format: 'mobi',
      title: data.title,
      cover: coverUrl,
      coverBlob,
      chapters: data.chapters,
      resourceUrls: data.resourceUrls,
      pageCount: data.chapters.length
    };
  } catch (err) {
    console.error(err);
    return null;
  }
}

// macOS 打包/压缩留下的元数据目录，里面的 “图片” 不是真正的页面。
// 拖拽目录、文件夹句柄和旧存档都从这里进，必须在分组前统一滤掉。
export function isJunkImagePath(path: unknown) {
  return String(path || '')
    .split(/[\\/]/)
    .some(segment => segment === '__MACOSX' || segment === '.DS_Store' || segment.startsWith('._'));
}

// 把散装图片按所在文件夹分组，每组生成一本书
/** 散装图片文件（File 及导入链路附加的相对路径字段） */
interface EpubImageFile extends Blob {
  name: string;
  webkitRelativePath?: string;
  customRelativePath?: string;
}

/**
 * 判断选中文件夹里的子目录是否都是「章节目录」：
 * 例如用户选了「金家杂货店/」，里面是 ch00001/、ch00002/、ch00003/，
 * 这时应合成一本书并按子目录分章，而不是每话单独变成一本书。
 */
function groupByChapterFolders(files: EpubImageFile[]) {
  const lists = files.map((f) => (f.customRelativePath || f.webkitRelativePath || '').split('/').filter(Boolean));
  // 每张图至少要有「书目录/章目录/文件」三层，才可能是「书 + 章」结构。
  if (lists.some((parts) => parts.length < 3)) return null;
  // 第一层必须是所有图片共同的目录（用户选中的那个文件夹）。
  const root = lists[0][0];
  if (!lists.every((parts) => parts[0] === root)) return null;
  const subdirs = new Set(lists.map((parts) => parts[1]));
  if (subdirs.size <= 1) return null;
  // 子目录必须基本都像章节名，否则就是普通的多本图集，保持原行为。
  const chapterish = [...subdirs].filter((name) => matchChapterHeading(name) !== null);
  if (chapterish.length < 2 || chapterish.length < subdirs.size * 0.6) return null;
  return { folderPath: root, folderName: root, files };
}

export function buildImageFolderBooks(imgFiles: EpubImageFile[]) {
  if (!imgFiles || imgFiles.length === 0) return [];
  // 先筛掉系统残留，避免垃圾文件影响目录判断。
  const usable = imgFiles.filter((f) => !isJunkImagePath(f.customRelativePath || f.webkitRelativePath || ''));
  if (!usable.length) return [];

  // 目录层级决定书与章：
  // - 选中的文件夹下直接放图片 → 每个子目录是一本书；
  // - 子目录本身是章节（ch00001 / 第01话 / 第一章）→ 它们同属一本书，按子目录分章。
  const chapterGrouping = groupByChapterFolders(usable);
  const folderGroups = new Map<string, { folderName: string; files: EpubImageFile[] }>();

  if (chapterGrouping) {
    folderGroups.set(chapterGrouping.folderPath, {
      folderName: chapterGrouping.folderName,
      files: chapterGrouping.files
    });
  } else {
    usable.forEach((f) => {
      const rel = f.customRelativePath || f.webkitRelativePath || '';
      const parts = rel.split('/').filter(Boolean);
      let groupName = '本地漫画图集';
      if (parts.length >= 2) {
        groupName = parts[parts.length - 2];
      } else if (usable.length === 1) {
        groupName = f.name.replace(/\.[^.]+$/, '');
      }
      const folderPath = parts.length >= 2 ? parts.slice(0, -1).join('/') : groupName;
      if (!folderGroups.has(folderPath)) folderGroups.set(folderPath, { folderName: groupName, files: [] });
      folderGroups.get(folderPath)!.files.push(f);
    });
  }

  return [...folderGroups.values()].map(({ folderName, files: groupImgs }) => {
    // 必须按完整相对路径排序：只按文件名会把 ch00001/0001、ch00002/0001…
    // 交错排开，章节被打散成一页一章。
    const sortKey = (file: EpubImageFile) => (
      file.customRelativePath || file.webkitRelativePath || file.name || ''
    );
    groupImgs.sort((a, b) => sortKey(a).localeCompare(sortKey(b), undefined, { numeric: true, sensitivity: 'base' }));
    const coverBlob = typeof Blob !== 'undefined' && groupImgs[0] instanceof Blob
      ? groupImgs[0]
      : null;
    const firstCoverUrl = coverBlob ? URL.createObjectURL(coverBlob) : null;
    // 同一书目录下再按「第01话/」这类子目录分章，和压缩包保持一致。
    const { chapters, pageChapters } = assignMangaChapters(
      groupImgs.map(file => String(file.customRelativePath || file.webkitRelativePath || file.name || ''))
        .map(path => path)
    );
    const pageItems = groupImgs.map((fileObj, idx) => {
      const page: Record<string, unknown> = {
        file: fileObj,
        url: idx === 0 ? firstCoverUrl : null
      };
      const ref = pageChapters[idx];
      if (ref) {
        page.chapterIndex = ref.chapterIndex;
        page.chapterTitle = ref.chapterTitle;
      }
      return page;
    });
    return {
      folderName,
      files: groupImgs,
      book: {
        id: 'img_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
        type: 'manga',
        format: 'images',
        title: folderName,
        cover: firstCoverUrl,
        coverBlob,
        pageItems: pageItems,
        pageCount: pageItems.length,
        chapters: chapters.length ? chapters : null
      }
    };
  });
}
