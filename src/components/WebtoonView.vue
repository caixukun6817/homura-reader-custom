<template>
  <div class="relative w-full h-full">
    <!-- Manga: 纵向条漫瀑布流，图片懒加载 -->
    <div
      v-if="isManga"
      ref="scrollRoot"
      data-reader-scroll
      class="no-scrollbar w-full h-full overflow-y-auto overscroll-contain touch-pan-y flex flex-col items-center py-2 gap-0"
      style="scroll-padding-top: calc(3.5rem + env(safe-area-inset-top)); scroll-padding-bottom: calc(4.5rem + env(safe-area-inset-bottom));"
    >
      <div
        v-for="(p, idx) in reader.activePages"
        :key="idx"
        :id="'webtoon-page-' + idx"
        class="webtoon-page w-full flex flex-col items-center justify-center shrink-0"
        :style="webtoonPageStyle(p)"
      >
        <img
          :data-lazy-index="idx"
          data-no-intrinsic-size
          class="manga-page-img bg-[var(--bg-card)] shadow-[0_1px_3px_color-mix(in_oklab,var(--md-shadow-color-soft)_24%,transparent)] rounded-sm select-none"
          :class="webtoonImageClass(p)"
          :style="webtoonImageStyle(p)"
          :alt="t('第 {0} 页', { 0: p.pageNumber })"
          decoding="async"
          draggable="false"
        />
      </div>
      <div class="shrink-0" style="height: calc(4.5rem + env(safe-area-inset-bottom));" aria-hidden="true"></div>
    </div>

    <!-- Novel: 长卷连续滚动 -->
    <div
      v-else
      ref="scrollRoot"
      data-reader-scroll
      class="no-scrollbar w-full h-full overflow-y-auto overscroll-contain touch-pan-y py-4 px-3 sm:px-2"
      style="scroll-padding-top: calc(3.5rem + env(safe-area-inset-top)); scroll-padding-bottom: calc(4.5rem + env(safe-area-inset-bottom));"
    >
      <div ref="novelContent" :style="novelContentStyle" class="mx-auto bg-[var(--md-reader-paper)] border-[0.5px] border-[var(--md-reader-rule)] rounded-[16px] p-5 sm:p-12 space-y-8">
        <section
          v-for="p in reader.activePages"
          :key="p.pageNumber"
          :id="'webtoon-page-' + ((p.pageNumber ?? 0) - 1)"
          data-novel-section
          class="webtoon-chapter border-b-[0.5px] border-[var(--md-reader-rule)] pb-6 last:border-none"
        >
          <div class="text-xs font-bold text-[var(--md-reader-ink-soft)] mb-4 flex items-center gap-2">
            <span class="truncate">{{ p.title }}</span>
            <i class="block w-[0.5px] h-3 shrink-0 bg-current opacity-30"></i>
            <span class="shrink-0">{{ t('第 {0} 章', { 0: p.pageNumber }) }}</span>
          </div>
          <div class="epub-content md-reader-prose select-text" :data-chapter-index="p.chapterIndex" @click="onContentLink" v-html="p.html"></div>
        </section>
      </div>
      <div class="shrink-0" style="height: calc(4.5rem + env(safe-area-inset-bottom));" aria-hidden="true"></div>
    </div>

    <ReaderFooter />
  </div>
</template>

<script setup lang="ts">
/* ============================================================================
   HOMURA · 纵向条漫 / 长卷滚动视图
   ----------------------------------------------------------------------------
   漫画由滚动位置驱动 prioritised 解码队列，IntersectionObserver 只负责
   进出视口通知；小说整卷直出。滚动位置实时回写 currentIndex 并防抖存进度。
   ========================================================================== */

import { shallowRef, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue';
import { useReaderStore } from '../stores/reader.ts';
import { decodePageImage, releaseDistantPageUrls, type MangaPageItem } from '../services/pagination.ts';
import { resolveProseStyle } from '../services/readerLayout.ts';
import { logRuntimeOperation } from '../services/runtimeLogs.ts';
import { decodeVisibleReaderImages, standaloneCover } from '../services/readerTransition.ts';
import type { Book, ReaderPage } from '../types.ts';
import ReaderFooter from './ReaderFooter.vue';
import { useI18n } from '../composables/useI18n.ts';

const { t } = useI18n();

// 原生侧 extract 线程池是 3，前端并发再高只会在 IPC 队列里排队。
const MANGA_DECODE_CONCURRENCY = 3;
const MANGA_VISIBLE_MARGIN = 2;
const MANGA_QUEUE_WINDOW = 18;
// 窄屏也保留档位差异，避免三个宽度都被视口截成同一值。
const NOVEL_SCROLL_WIDTHS: Record<string, string> = {
  screen: 'min(90%, 660px)',
  medium: 'min(95%, 720px)',
  wide: 'min(100%, 1024px)'
};

const props = defineProps({ opening: Boolean });
const emit = defineEmits<{ 'first-frame': [book: Book, ready: boolean, cover?: HTMLImageElement | null] }>();
const reader = useReaderStore();
function onContentLink(event: MouseEvent) {
  const link = (event.target as Element)?.closest<HTMLAnchorElement>('a[href]');
  if (!link) return;
  event.preventDefault();
  event.stopPropagation();
  if (reader.currentBook?.format !== 'epub') return;
  const chapterIndex = Number(link.closest('[data-chapter-index]')?.getAttribute('data-chapter-index'));
  reader.followEpubLink(link.getAttribute('href') || '', chapterIndex);
}

const scrollRoot = shallowRef<HTMLElement | null>(null);
const novelContent = shallowRef<HTMLElement | null>(null);
let scrollFrame = 0;
let novelOffsetFrame = 0;
let mangaOffsetFrame = 0;
let novelOffsets: number[] = [];
let mangaPageOffsets: number[] = [];
let mangaImages: HTMLImageElement[] = [];
const mangaDecodeQueue = new Map<number, { index: number; imgEl: HTMLImageElement; pageData: ReaderPage; seq: number }>();
const mangaDecoding = new Map<number, number>();
const mangaLoadedIndexes = new Set<number>();
let mangaDecodeActive = 0;
let mangaDecodeSeq = 0;
let mangaDecodeToken = 0;
let lastMangaDirection = 1;
let lastScrollTop = 0;
let lastScrollAt = 0;
let mangaScrollVelocity = 0;
let webtoonScrollTimer = 0;
let webtoonScrollSettleTimer = 0;
let webtoonScrollTarget: number | null = null;
let webtoonScrollLastAt = 0;
let readingOperationTimer = 0;
let readingOperationStartIndex: number | null = null;
const WEBTOON_SCROLL_INTERVAL = 90;
const WEBTOON_SCROLL_SETTLE = 400;
const mountedBookId = reader.currentBook?.id;
const mountedBook = reader.currentBook;
const initialMangaIndex = reader.currentBook?.type === 'manga' ? reader.currentIndex : 0;
let restoringMangaProgress = initialMangaIndex > 0;
let disposed = false;
let boundsObserver: ResizeObserver | null = null;
let novelContentObserver: ResizeObserver | null = null;
let lastMangaImage: HTMLImageElement | null = null;
const mangaHasStableLayout = !!(mountedBook?.pageItems || []).every(hasPageSize);
// 打开兜底：任何情况下都不该让用户无限等加载条。
// 到点仍未上报首帧就直接进入阅读器，图片继续在后台补。
const OPENING_FALLBACK_MS = 8000;
let openingFallbackTimer: ReturnType<typeof setTimeout> | null = null;
// 恢复进度时图片还没解码，整卷高度只有占位估算，浏览器会把 scrollTop 夹在
// 可达范围里（通常就是卷首）。只滚一次就会停在顶部，所以记下目标页持续校准，
// 等图片解码把高度撑起来后真正落位，再交还给滚动同步逻辑。
const MANGA_RESTORE_TIMEOUT_MS = 5000;
const MANGA_RESTORE_MAX_TICKS = 600;
let pendingMangaRestore: number | null = initialMangaIndex > 0 ? initialMangaIndex : null;
let mangaRestoreTicks = 0;
let mangaRestoreFrame = 0;
let mangaRestoreStartedAt = 0;
let mangaRestoreSettled = 0;

const novelContentStyle = computed(() => ({
  ...resolveProseStyle(reader.layoutConfig),
  maxWidth: NOVEL_SCROLL_WIDTHS[reader.layoutConfig.webtoonFit] ?? NOVEL_SCROLL_WIDTHS.screen
}));
const isManga = computed(() => reader.currentBook && reader.currentBook.type === 'manga');

function hasPageSize(page: ReaderPage | null | undefined) {
  return Number(page?.imageWidth) > 0 && Number(page?.imageHeight) > 0;
}

function webtoonPageStyle(page: ReaderPage) {
  if (!hasPageSize(page)) return undefined;
  const width = Number(page?.imageWidth) || 0;
  const height = Number(page?.imageHeight) || 0;
  const ratio = width / height;
  const fit = reader.layoutConfig.webtoonFit;
  // 屏外页的高度由 contain-intrinsic-size 估算，必须贴近真实值：
  // 一条 960x4011 的长图在 390 宽屏上约 1630px，固定 800px 会让整卷估算高度只有一半，
  // 恢复进度时滚动位置严重偏移，浏览器要反复重排修正，首帧迟迟不就绪，
  // 表现就是「重新进入卡在加载条」。
  const estimateStyle: Record<string, string> = {};
  const estimated = estimatePageHeight(ratio, fit);
  if (estimated > 0) estimateStyle.containIntrinsicSize = `auto ${Math.round(estimated)}px`;

  // 页面高度只由图片自己撑开，这里不再下发 aspect-ratio。
  // 曾经容器用 aspect-ratio 定高、图片再 h-full + object-contain 填进去：
  // 容器高度是「屏宽 ÷ 比例」的机器小数（878 宽下是 975.55px），浏览器取整到
  // 975 或 976，而 object-contain 的图片按真实比例落在 975.55 —— 每页之间就会
  // 漏出半像素的底色，整卷看下来是一条贯穿的细缝。
  if (fit === 'screen') {
    // 对应旧的 max-height + w-auto：宽度受容器、原图宽度和屏幕高度三重限制。
    const naturalWidth = width > 0 ? `${width}px` : '100%';
    return {
      ...estimateStyle,
      width: `min(100%, min(${naturalWidth}, calc((100dvh - 6rem) * ${ratio})))`
    };
  }
  return {
    ...estimateStyle,
    width: fit === 'medium' ? 'min(100%, 720px)' : 'min(100%, 1024px)'
  };
}

// 按当前视口宽度与图片比例估算这一页渲染后的高度，供屏外页占位使用。
function estimatePageHeight(ratio: number, fit: string) {
  if (!Number.isFinite(ratio) || ratio <= 0) return 0;
  const viewport = scrollRoot.value?.clientWidth
    || (typeof window !== 'undefined' ? window.innerWidth : 0);
  if (!viewport) return 0;
  const widthLimit = fit === 'medium'
    ? Math.min(viewport, 720)
    : fit === 'wide'
      ? Math.min(viewport, 1024)
      : viewport;
  return widthLimit / ratio;
}

// 比例挂在图片自己身上：还没解码的 img 没有固有尺寸，靠这个 aspect-ratio
// 才能先按正确比例占位；解码后它的自然高度与之一致，页面高度不会跳。
// 容器不设高度，避免「容器定高 + 图片填满」两套高度源在亚像素上对不齐产生细缝。
function webtoonImageStyle(page: ReaderPage) {
  const width = Number(page?.imageWidth) || 0;
  const height = Number(page?.imageHeight) || 0;
  if (!(width > 0 && height > 0)) return undefined;
  return { aspectRatio: `${width} / ${height}` };
}

function webtoonImageClass(page: ReaderPage) {
  // h-auto：高度完全由图片按自身比例算出，相邻两页严丝合缝。
  if (hasPageSize(page)) return 'block w-full h-auto object-contain';
  const fit = reader.layoutConfig.webtoonFit;
  if (fit === 'screen') return 'max-h-[calc(100dvh-6rem)] w-auto max-w-full object-contain mx-auto';
  if (fit === 'medium') return 'w-full max-w-[720px] h-auto object-contain mx-auto';
  return 'w-full max-w-[1024px] h-auto object-contain mx-auto';
}

// 条漫滚出预载窗口后释放原图 URL 与 DOM 位图，避免整本图的编码字节都留在内存里。
// 半径要按「解码后的位图」算：一条 960x4011 的长图即使按显示宽度解码也有约 2.4MB，
// 半径太大（曾设 14 页≈29 页）会让常驻内存到几百 MB，往回翻或重进直接卡死。
const WEBTOON_URL_RETAIN_RADIUS = 8;
function releaseFarWebtoonPages(currentIdx: number) {
  if (mountedBook) releaseDistantPageUrls(mountedBook, currentIdx, WEBTOON_URL_RETAIN_RADIUS);
}

function cancelMangaDecode(index: number) {
  mangaDecodeQueue.delete(index);
  // 原生解压无法真正中止；删掉 token 让迟到结果不再写回 img。
  mangaDecoding.delete(index);
}

// 清掉 src 会同步丢掉图片的固有高度，整卷高度瞬间缩短会把滚动位置带跑。
// 释放前把当前渲染高度钉在页面容器上，重新解码后再恢复自然布局。
function releaseImageElement(imgEl: HTMLImageElement) {
  // 还在加载的页不要急着放掉：此时量到的是 alt 行高，会把整卷高度记小。
  if (!imgEl?.getAttribute('src') || !imgEl.complete || !imgEl.naturalHeight) return;
  const wrapper = imgEl.parentElement;
  const height = imgEl.getBoundingClientRect().height;
  if (wrapper && height > 0) {
    wrapper.style.height = `${height}px`;
    wrapper.dataset.placeholderHeight = '1';
  }
  imgEl.style.visibility = 'hidden';
  imgEl.removeAttribute('src');
  // 下次滚回来必须重新走 decode；只删 src 会命中 data-current-src 的旧判断。
  imgEl.removeAttribute('data-current-src');
  const index = Number(imgEl.getAttribute('data-lazy-index'));
  if (Number.isInteger(index)) {
    mangaLoadedIndexes.delete(index);
    cancelMangaDecode(index);
  }
}

let firstFrameReported = false;
const failedOpeningImages = new Set<number>();

function reportFirstFrame(ready: boolean, cover?: HTMLImageElement | null) {
  if (firstFrameReported || !mountedBook || disposed || reader.currentBook !== mountedBook) return;
  firstFrameReported = true;
  if (openingFallbackTimer) {
    clearTimeout(openingFallbackTimer);
    openingFallbackTimer = null;
  }
  emit('first-frame', mountedBook, ready, cover);
}

function checkOpeningMangaFrame(index: number, ready: boolean) {
  if (firstFrameReported) return;
  if (!props.opening) {
    if (index === initialMangaIndex) reportFirstFrame(ready);
    return;
  }
  if (!ready) failedOpeningImages.add(index);
  if (failedOpeningImages.has(initialMangaIndex)) {
    reportFirstFrame(false);
    return;
  }
  if (!mangaLoadedIndexes.has(initialMangaIndex)) {
    // 目标页还没就绪：确保它确实在解码队列里。
    enqueueMangaDecode(initialMangaIndex);
    return;
  }
  // 目标页就绪就进入阅读器，不再等「可见范围全部加载」。
  // 旧逻辑要求整屏每页都加载完成，只要其中一页解码失败、或者对应 img 还没进 DOM
  // 被静默跳过，就会既不成功也不失败地一直等下去，表现就是加载条卡死。
  // 其余页交给预载队列继续加载，用户先看到已就绪的第一屏即可。
  if (!mangaHasStableLayout) measureMangaOffsets();
  reportFirstFrame(true, initialMangaIndex === 0 ? mangaImages[0] : null);
}

function restoreImageElement(imgEl: HTMLImageElement) {
  const wrapper = imgEl?.parentElement;
  if (wrapper?.dataset.placeholderHeight) {
    wrapper.style.height = '';
    delete wrapper.dataset.placeholderHeight;
  }
  if (imgEl) imgEl.style.visibility = '';
}

function enqueueMangaDecode(index: number) {
  if (disposed || !isManga.value) return;
  const imgEl = mangaImages[index];
  const pageData = reader.activePages[index];
  if (!imgEl || !pageData) return;
  if (imgEl.getAttribute('src') && imgEl.complete && imgEl.naturalHeight) {
    mangaLoadedIndexes.add(index);
    return;
  }
  if (mangaDecoding.has(index)) return;
  const pending = mangaDecodeQueue.get(index);
  if (pending) return;
  mangaDecodeQueue.set(index, {
    index,
    imgEl,
    pageData,
    seq: mangaDecodeSeq++
  });
  pumpMangaDecodeQueue();
}

function mangaDecodeScore(index: number, visible: { start: number; end: number }, current: number) {
  if (index >= visible.start && index <= visible.end) {
    return Math.abs(index - current);
  }
  const signedOffset = (index - current) * lastMangaDirection;
  // 预取方向比回滚方向更值得先解；旧任务的距离必须按最新阅读线实时计算。
  return signedOffset >= 0 ? 100 + signedOffset : 500 - signedOffset;
}

// 高速滑动时只保留少量在途任务，新视口可以插队到旧预取前面；
// 否则几十页同时调原生解压，会把当前可见页堵在 IPC 队列末尾。
function pumpMangaDecodeQueue() {
  if (disposed || !isManga.value) return;
  const visible = getMangaVisibleRange();
  const current = reader.currentIndex;
  for (const [index] of mangaDecodeQueue) {
    if (Math.abs(index - current) > MANGA_QUEUE_WINDOW) {
      mangaDecodeQueue.delete(index);
    }
  }
  while (mangaDecodeActive < MANGA_DECODE_CONCURRENCY && mangaDecodeQueue.size > 0) {
    let best: { index: number; imgEl: HTMLImageElement; pageData: ReaderPage; seq: number } | null = null;
    let bestScore = Infinity;
    for (const task of mangaDecodeQueue.values()) {
      const score = mangaDecodeScore(task.index, visible, current);
      if (!best || score < bestScore || (score === bestScore && task.seq < best.seq)) {
        best = task;
        bestScore = score;
      }
    }
    if (!best) break;
    mangaDecodeQueue.delete(best.index);
    const token = ++mangaDecodeToken;
    mangaDecoding.set(best.index, token);
    mangaDecodeActive++;
    decodePageImage(best.imgEl, best.pageData.itemRef as MangaPageItem, {
      preserveSrcOnEmpty: true,
      requireDecode: props.opening
    })
      .then(ok => {
        if (disposed || reader.currentBook?.id !== mountedBookId) return;
        if (mangaDecoding.get(best.index) !== token) return;
        const ready = ok && best.imgEl.naturalWidth > 0;
        if (ready) {
          mangaLoadedIndexes.add(best.index);
          restoreImageElement(best.imgEl);
          // 页面从占位高度换成真实高度会改变整卷高度，恢复中的位置要重新推一次。
          if (pendingMangaRestore !== null) measureMangaOffsets();
        }
        checkOpeningMangaFrame(best.index, ready);
      })
      .catch(err => {
        if (!disposed) console.warn('[HOMURA] 条漫页面解码失败', best.index, err);
        if (mangaDecoding.get(best.index) === token) checkOpeningMangaFrame(best.index, false);
      })
      .finally(() => {
        if (disposed) return;
        if (mangaDecoding.get(best.index) === token) mangaDecoding.delete(best.index);
        mangaDecodeActive--;
        releaseFarMangaImages();
        pumpMangaDecodeQueue();
      });
  }
}

function getMangaVisibleRange() {
  const root = scrollRoot.value;
  const lastIndex = reader.activePages.length - 1;
  if (!root || lastIndex < 0) return { start: 0, end: 0 };
  const start = findMangaPageIndex(root.scrollTop);
  const end = Math.max(start, findMangaPageIndex(root.scrollTop + root.clientHeight));
  return {
    start: Math.min(start, lastIndex),
    end: Math.min(end, lastIndex)
  };
}

function getMangaRetentionRange() {
  const lastIndex = reader.activePages.length - 1;
  const visible = getMangaVisibleRange();
  const ahead = mangaPrefetchAhead();
  if (lastMangaDirection < 0) {
    return {
      start: Math.max(0, visible.start - ahead),
      end: Math.min(lastIndex, visible.end + MANGA_VISIBLE_MARGIN)
    };
  }
  return {
    start: Math.max(0, visible.start - MANGA_VISIBLE_MARGIN),
    end: Math.min(lastIndex, visible.end + ahead)
  };
}

function releaseFarMangaImages() {
  const root = scrollRoot.value;
  if (!root) return;
  const range = getMangaRetentionRange();
  if (mangaLoadedIndexes.size === 0) return;
  const rootRect = root.getBoundingClientRect();
  // 只检查已解码的页，避免每帧遍历整本书的几千张图。
  for (const index of mangaLoadedIndexes) {
    if (index >= range.start && index <= range.end) continue;
    const imgEl = mangaImages[index];
    if (!imgEl) continue;
    // 页偏移可能因图片尚未加载而短暂滞后；真实矩形仍与视口相交时绝不释放。
    const pageRect = (imgEl.parentElement || imgEl).getBoundingClientRect();
    if (pageRect.bottom > rootRect.top && pageRect.top < rootRect.bottom) continue;
    releaseImageElement(imgEl);
  }
}

// 页面高度由「行内 width + aspect-ratio」唯一确定，因此位置可以纯计算得出。
// 旧实现逐页读 offsetTop：每读一次都会强制同步布局，几百页长图（单页 1600px 以上）
// 叠加 scrollIntoView 会把主线程堵死，加载页的进度条就再也走不动。
const FALLBACK_PAGE_HEIGHT = 480;

function measureMangaOffsets() {
  const root = scrollRoot.value;
  if (!root || disposed || !isManga.value) {
    mangaPageOffsets = [];
    return;
  }
  const pages = reader.activePages;
  const fit = reader.layoutConfig.webtoonFit;
  const offsets = new Array<number>(pages.length);
  let cursor = 0;
  for (let index = 0; index < pages.length; index++) {
    offsets[index] = cursor;
    const width = Number(pages[index]?.imageWidth) || 0;
    const height = Number(pages[index]?.imageHeight) || 0;
    const estimated = width > 0 && height > 0 ? estimatePageHeight(width / height, fit) : 0;
    cursor += estimated > 0 ? estimated : FALLBACK_PAGE_HEIGHT;
  }
  mangaPageOffsets = offsets;
}

function scheduleMangaOffsetMeasure() {
  if (disposed || !isManga.value || mangaOffsetFrame) return;
  mangaOffsetFrame = requestAnimationFrame(() => {
    mangaOffsetFrame = 0;
    measureMangaOffsets();
    syncMangaScrollPosition();
  });
}

function ensureMangaOffsets() {
  if (mangaPageOffsets.length !== reader.activePages.length) measureMangaOffsets();
}

function scheduleReadingOperationLog(previousIndex: number) {
  if (readingOperationStartIndex === null) readingOperationStartIndex = previousIndex;
  if (readingOperationTimer) window.clearTimeout(readingOperationTimer);
  readingOperationTimer = window.setTimeout(() => {
    readingOperationTimer = 0;
    const startIndex = readingOperationStartIndex;
    readingOperationStartIndex = null;
    if (startIndex === null || startIndex === reader.currentIndex) return;
    logRuntimeOperation(
      '滚动阅读',
      `${reader.currentBook?.title || '作品'} · 第 ${startIndex + 1} 页 → 第 ${reader.currentIndex + 1} 页`
    );
  }, 700);
}

function findMangaPageIndex(probe: number): number {
  let low = 0;
  let high = mangaPageOffsets.length - 1;
  let result = 0;
  while (low <= high) {
    const middle = (low + high) >> 1;
    if (mangaPageOffsets[middle] <= probe) {
      result = middle;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }
  return result;
}

function mangaPrefetchAhead() {
  const speed = Math.abs(mangaScrollVelocity);
  if (speed >= 4200) return 10;
  if (speed >= 2000) return 8;
  if (speed >= 650) return 5;
  return 2;
}

function syncMangaScrollPosition() {
  if (disposed || !isManga.value || reader.currentBook?.id !== mountedBookId) return;
  const root = scrollRoot.value;
  if (!root || reader.activePages.length === 0) return;
  // 恢复旧进度时先不要用滚动容器的初始 top 覆盖 currentIndex。
  // pendingMangaRestore 同样要挡住：图片还没解码完，此刻的 top 不代表用户读了哪里。
  if (restoringMangaProgress || props.opening || pendingMangaRestore !== null) return;

  ensureMangaOffsets();
  const probe = root.scrollTop + root.clientHeight * 0.45;
  let nextIndex = mangaPageOffsets.length ? findMangaPageIndex(probe) : 0;
  const canScroll = root.scrollHeight > root.clientHeight + 2;
  if (canScroll && root.scrollTop + root.clientHeight >= root.scrollHeight - 2) {
    nextIndex = reader.activePages.length - 1;
  }

  if (Math.abs(mangaScrollVelocity) > 80) {
    lastMangaDirection = mangaScrollVelocity < 0 ? -1 : 1;
  }
  const visible = getMangaVisibleRange();
  for (let index = visible.start; index <= visible.end; index++) {
    enqueueMangaDecode(index);
  }
  const ahead = mangaPrefetchAhead();
  for (let offset = 1; offset <= ahead; offset++) {
    const index = nextIndex + lastMangaDirection * offset;
    if (index >= 0 && index < reader.activePages.length) {
      enqueueMangaDecode(index);
    }
  }
  releaseFarMangaImages();

  if (nextIndex !== reader.currentIndex) {
    const previousIndex = reader.currentIndex;
    reader.currentIndex = nextIndex;
    scheduleReadingOperationLog(previousIndex);
    reader.pageIndicator = `${nextIndex + 1} / ${reader.activePages.length}`;
    reader.sliderValue = nextIndex;
    if (!props.opening) reader.touchProgress();
    releaseFarWebtoonPages(nextIndex);
  }
}

// 章节位置只在尺寸变化时量一次，滚动时用二分查找当前章。
// 之前每帧 querySelectorAll + 逐章 getBoundingClientRect，长篇小说会把主线程吃满。
function measureNovelOffsets() {
  const root = scrollRoot.value;
  if (!root || disposed || isManga.value) {
    novelOffsets = [];
    return;
  }
  const sections = root.querySelectorAll('section[data-novel-section]');
  const rootTop = root.getBoundingClientRect().top;
  const scrollTop = root.scrollTop;
  novelOffsets = Array.from(sections, section => section.getBoundingClientRect().top - rootTop + scrollTop);
}

function scheduleNovelOffsetMeasure() {
  if (disposed || isManga.value || novelOffsetFrame) return;
  novelOffsetFrame = requestAnimationFrame(() => {
    novelOffsetFrame = 0;
    measureNovelOffsets();
  });
}

function ensureNovelOffsets() {
  if (novelOffsets.length !== reader.activePages.length) measureNovelOffsets();
}

function findNovelSectionIndex(probe: number) {
  let low = 0;
  let high = novelOffsets.length - 1;
  let result = 0;
  while (low <= high) {
    const middle = (low + high) >> 1;
    if (novelOffsets[middle] <= probe) {
      result = middle;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }
  return result;
}

function syncNovelScrollPosition() {
  if (disposed || reader.currentBook?.id !== mountedBookId) return;
  const root = scrollRoot.value;
  if (!root || isManga.value || reader.activePages.length === 0) return;

  ensureNovelOffsets();
  const probe = root.scrollTop + root.clientHeight * 0.45;
  let nextIndex = novelOffsets.length ? findNovelSectionIndex(probe) : 0;
  // 末章较短时可能始终到不了阅读线，滚到底部仍应记到最后一章。
  const canScroll = root.scrollHeight > root.clientHeight + 2;
  if (canScroll && root.scrollTop + root.clientHeight >= root.scrollHeight - 2) {
    nextIndex = reader.activePages.length - 1;
  }

  if (nextIndex === reader.currentIndex) return;
  const previousIndex = reader.currentIndex;
  reader.currentIndex = nextIndex;
  scheduleReadingOperationLog(previousIndex);
  reader.pageIndicator = `${nextIndex + 1} / ${reader.activePages.length}`;
  reader.sliderValue = nextIndex;
  if (!props.opening) reader.touchProgress();
}

function onScroll() {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    const root = scrollRoot.value;
    if (root) {
      const now = performance.now();
      const top = root.scrollTop;
      const elapsed = now - lastScrollAt;
      if (elapsed > 0) mangaScrollVelocity = (top - lastScrollTop) / elapsed * 1000;
      lastScrollTop = top;
      lastScrollAt = now;
    }
    syncScrollBounds();
    if (isManga.value) syncMangaScrollPosition();
    else syncNovelScrollPosition();
  });
}

function syncScrollBounds() {
  const root = scrollRoot.value;
  if (!root || disposed || reader.currentBook?.id !== mountedBookId) return;
  if (isManga.value && (!lastMangaImage || !lastMangaImage.isConnected)) {
    lastMangaImage = root.querySelector(`img[data-lazy-index="${reader.activePages.length - 1}"]`);
  }
  const atStart = root.scrollTop <= 2;
  const atEnd = root.scrollTop + root.clientHeight >= root.scrollHeight - 2
    && (!isManga.value || !!(lastMangaImage?.complete && lastMangaImage.naturalHeight));
  const previous = reader.webtoonBounds;
  if (previous.atStart === atStart && previous.atEnd === atEnd) return;
  reader.webtoonBounds = { atStart, atEnd };
}

function onContentLoad() {
  syncScrollBounds();
  if (isManga.value) {
    if (pendingMangaRestore !== null) {
      // 图片陆续解码会改变整卷高度，恢复中的目标页位置要跟着重算并重新推。
      measureMangaOffsets();
      stepMangaRestore();
      return;
    }
    if (!mangaHasStableLayout) scheduleMangaOffsetMeasure();
  } else {
    scheduleNovelOffsetMeasure();
  }
}

function scrollToSection(index: number, behavior: ScrollBehavior = 'auto') {
  const root = scrollRoot.value;
  if (!root) return;
  cancelQueuedWebtoonScroll();
  if (isManga.value) {
    // 优先用计算好的偏移直接设滚动位置：scrollIntoView 会让浏览器为定位重新布局
    // 整卷（几百页长图），恢复进度时足以把主线程卡住。
    ensureMangaOffsets();
    if (Number.isFinite(mangaPageOffsets[index])) {
      const paddingTop = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      root.scrollTo({ top: Math.max(0, mangaPageOffsets[index] - paddingTop), behavior });
      return;
    }
    const target = root.querySelector('#webtoon-page-' + index);
    if (target) target.scrollIntoView({ behavior, block: 'start' });
    return;
  }
  ensureNovelOffsets();
  if (Number.isFinite(novelOffsets[index])) {
    // scrollTo 不走 scroll-padding，手动减去顶部工具栏预留高度。
    const paddingTop = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    root.scrollTo({ top: Math.max(0, novelOffsets[index] - paddingTop), behavior });
  }
}

// 目标页对应的滚动位置：优先用纯计算的偏移，避免为定位触碰整卷布局。
function mangaRestoreTargetTop(index: number) {
  const root = scrollRoot.value;
  if (!root) return 0;
  ensureMangaOffsets();
  const offset = mangaPageOffsets[index];
  if (!Number.isFinite(offset)) return 0;
  const paddingTop = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
  return Math.max(0, offset - paddingTop);
}

function finishMangaRestore(landed: boolean) {
  pendingMangaRestore = null;
  restoringMangaProgress = false;
  measureMangaOffsets();
  // 只有真正落到目标页才让滚动位置反写 currentIndex。
  // 超时兜底时位置可能还停在卷首附近，此时反写会把进度改成第 1 页，
  // 用户下次进来就真的从头开始了。
  if (landed) syncMangaScrollPosition();
}

// 把滚动位置往目标页推一格。内容高度还不够时先停在能到的最远处，
// 等解码把这一页及前面的占位高度换成真实高度后再继续推。
function stepMangaRestore() {
  const root = scrollRoot.value;
  if (disposed || pendingMangaRestore === null || !root || !isManga.value) return;
  if (!mangaRestoreStartedAt) mangaRestoreStartedAt = performance.now();
  const target = mangaRestoreTargetTop(pendingMangaRestore);
  const maxTop = Math.max(0, root.scrollHeight - root.clientHeight);
  root.scrollTop = Math.min(target, maxTop);
  if (Math.abs(root.scrollTop - target) <= 2) mangaRestoreSettled += 1;
  else mangaRestoreSettled = 0;
  // 连续两帧都稳定落在目标页才算完成：解码引起的高度变化会让位置反复被推开。
  if (mangaRestoreSettled >= 2) {
    finishMangaRestore(true);
    return;
  }
  mangaRestoreTicks += 1;
  const expired = performance.now() - mangaRestoreStartedAt > MANGA_RESTORE_TIMEOUT_MS;
  if (expired || mangaRestoreTicks > MANGA_RESTORE_MAX_TICKS) {
    // 超时兜底：即使没到目标也交还控制权，不能让恢复流程一直锁着滚动同步。
    finishMangaRestore(false);
    return;
  }
  scheduleMangaRestoreFrame();
}

function scheduleMangaRestoreFrame() {
  if (disposed || pendingMangaRestore === null || mangaRestoreFrame) return;
  mangaRestoreFrame = requestAnimationFrame(() => {
    mangaRestoreFrame = 0;
    stepMangaRestore();
  });
}

function startMangaRestore() {
  if (!isManga.value || initialMangaIndex <= 0) return;
  pendingMangaRestore = initialMangaIndex;
  mangaRestoreTicks = 0;
  mangaRestoreSettled = 0;
  mangaRestoreStartedAt = 0;
  stepMangaRestore();
}

function cancelQueuedWebtoonScroll() {
  if (webtoonScrollTimer) window.clearTimeout(webtoonScrollTimer);
  if (webtoonScrollSettleTimer) window.clearTimeout(webtoonScrollSettleTimer);
  webtoonScrollTimer = 0;
  webtoonScrollSettleTimer = 0;
  webtoonScrollTarget = null;
  webtoonScrollLastAt = 0;
}

// 连续按键 / 滚轮翻页时只累加目标位置，合并成一次平滑滚动，避免动画排队互相打断
function flushWebtoonScroll() {
  const root = scrollRoot.value;
  const target = webtoonScrollTarget;
  if (!root || target === null || disposed) return;
  webtoonScrollLastAt = performance.now();
  const limit = Math.max(0, root.scrollHeight - root.clientHeight);
  root.scrollTo({ top: Math.min(limit, target), behavior: 'smooth' });
  if (webtoonScrollSettleTimer) window.clearTimeout(webtoonScrollSettleTimer);
  webtoonScrollSettleTimer = window.setTimeout(() => {
    webtoonScrollSettleTimer = 0;
    webtoonScrollTarget = null;
  }, WEBTOON_SCROLL_SETTLE);
}

function queueWebtoonScroll(direction: number) {
  const root = scrollRoot.value;
  if (!root || disposed) return;
  if (webtoonScrollSettleTimer) window.clearTimeout(webtoonScrollSettleTimer);
  webtoonScrollSettleTimer = 0;
  const maxTop = Math.max(0, root.scrollHeight - root.clientHeight);
  const base = webtoonScrollTarget ?? root.scrollTop;
  webtoonScrollTarget = Math.min(maxTop, Math.max(0, base + direction * root.clientHeight * 0.88));
  const elapsed = performance.now() - webtoonScrollLastAt;
  if (elapsed >= WEBTOON_SCROLL_INTERVAL) {
    flushWebtoonScroll();
    return;
  }
  if (!webtoonScrollTimer) {
    webtoonScrollTimer = window.setTimeout(() => {
      webtoonScrollTimer = 0;
      flushWebtoonScroll();
    }, WEBTOON_SCROLL_INTERVAL - elapsed);
  }
}

onMounted(() => {
  const total = reader.activePages.length;
  reader.pageIndicator = `${reader.currentIndex + 1} / ${total}`;
  reader.sliderValue = reader.currentIndex;
  scrollRoot.value!.addEventListener('scroll', onScroll, { passive: true });
  scrollRoot.value!.addEventListener('load', onContentLoad, true);
  boundsObserver = new ResizeObserver(() => {
    syncScrollBounds();
    if (isManga.value) scheduleMangaOffsetMeasure();
    else scheduleNovelOffsetMeasure();
  });
  boundsObserver.observe(scrollRoot.value!);
  if (!isManga.value && novelContent.value) {
    novelContentObserver = new ResizeObserver(() => {
      syncScrollBounds();
      scheduleNovelOffsetMeasure();
    });
    novelContentObserver.observe(novelContent.value);
  }

  // 注册滚动入口：store 的翻页 / 滑条动作在条漫模式下转成滚动
  reader.webtoonScrollBy = queueWebtoonScroll;
  reader.webtoonScrollTo = (idx: number, fragment?: string) => {
    const section = scrollRoot.value?.querySelector(`#webtoon-page-${idx}`);
    const anchor = fragment && Array.from(section?.querySelectorAll<HTMLElement>('[id]') || []).find(element => element.id === fragment);
    const root = scrollRoot.value;
    if (anchor && root) {
      const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      root.scrollTo({ top: Math.max(0, root.scrollTop + anchor.getBoundingClientRect().top - root.getBoundingClientRect().top - padding), behavior: 'auto' });
    } else scrollToSection(idx, 'smooth');
  };

  if (isManga.value) {
    // 条漫恢复进度时先把容器滚到目标页，再建立观察器，避免启动时抢解第一页。
    if (initialMangaIndex > 0) scrollToSection(initialMangaIndex, 'auto');
    mangaImages = Array.from(scrollRoot.value!.querySelectorAll('img[data-lazy-index]'));
    enqueueMangaDecode(initialMangaIndex);
    reader.webtoonObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (disposed || reader.currentBook?.id !== mountedBookId) return;
        const lazyIndex = parseInt(entry.target.getAttribute('data-lazy-index') as string, 10);
        if (!Number.isInteger(lazyIndex)) return;
        if (!entry.isIntersecting || props.opening) return;
        enqueueMangaDecode(lazyIndex);
      });
    }, { root: scrollRoot.value, rootMargin: '1600px 0px', threshold: 0.01 });

    scrollRoot.value!.querySelectorAll('img[data-lazy-index]').forEach(img => (reader.webtoonObserver as IntersectionObserver).observe(img));
    lastMangaImage = scrollRoot.value!.querySelector(`img[data-lazy-index="${total - 1}"]`);
    lastScrollTop = scrollRoot.value!.scrollTop;
    lastScrollAt = performance.now();
    measureMangaOffsets();
    if (!restoringMangaProgress) syncMangaScrollPosition();
    // 兜底：到点仍未首帧就放行进阅读器，避免永远停在加载条。
    if (props.opening && !firstFrameReported) {
      openingFallbackTimer = setTimeout(() => {
        openingFallbackTimer = null;
        if (!disposed && !firstFrameReported) reportFirstFrame(true);
      }, OPENING_FALLBACK_MS);
    }
  }

  // 挂载后的 DOM 已可测量，必须在首次绘制前恢复位置；延时恢复会先露出卷首再跳动。
  if (isManga.value && initialMangaIndex > 0) {
    // 条漫不能只滚一次：此时图片尚未解码，整卷高度不足，scrollTop 会被夹在顶部。
    startMangaRestore();
    syncScrollBounds();
  } else if (initialMangaIndex > 0 || (!isManga.value && reader.currentIndex > 0)) {
    if (!isManga.value) measureNovelOffsets();
    scrollToSection(isManga.value ? initialMangaIndex : reader.currentIndex, 'instant');
    if (isManga.value) {
      restoringMangaProgress = false;
      measureMangaOffsets();
      syncMangaScrollPosition();
    } else {
      syncNovelScrollPosition();
    }
    syncScrollBounds();
  } else {
    if (!isManga.value) scheduleNovelOffsetMeasure();
    syncNovelScrollPosition();
    syncScrollBounds();
  }
  if (!isManga.value) {
    if (props.opening && novelContent.value && scrollRoot.value) {
      const cover = reader.currentIndex === 0
        ? standaloneCover(novelContent.value.querySelector('.epub-content'))
        : null;
      void decodeVisibleReaderImages(novelContent.value, scrollRoot.value).then(() => reportFirstFrame(true, cover));
    } else reportFirstFrame(true);
  }
});

// 漫画按章加载：切章会整批换成另一章的页，旧的偏移/图片表必须丢弃，
// 否则滚动位置会继续按上一章的排版计算。
watch(() => reader.activePages, async () => {
  if (disposed || !isManga.value) return;
  mangaPageOffsets = [];
  mangaImages = [];
  mangaLoadedIndexes.clear();
  mangaDecodeQueue.clear();
  mangaDecoding.clear();
  mangaDecodeActive = 0;
  lastMangaImage = null;
  await nextTick();
  if (disposed) return;
  const root = scrollRoot.value;
  // 页面列表的 key 是索引，切章后 Vue 会复用同一批 img 节点：
  // 不清掉 src 会继续显示上一章的图，清掉 data-current-src 才能让解码重新写入。
  root?.querySelectorAll<HTMLImageElement>('img[data-lazy-index]').forEach(img => {
    img.removeAttribute('src');
    img.removeAttribute('data-current-src');
    img.style.visibility = '';
  });
  mangaImages = Array.from(root?.querySelectorAll('img[data-lazy-index]') || []);
  measureMangaOffsets();
  // 观察器在切章时断开过，新章节的节点要重新挂上，否则往下滑不会加载。
  const observer = reader.webtoonObserver as IntersectionObserver | null;
  if (observer) {
    observer.disconnect();
    root?.querySelectorAll('img[data-lazy-index]').forEach(img => observer.observe(img));
  }
  // 新章节从第一页开始：把滚动位置一起归位，否则会停在上一章滚到的深度。
  const startIndex = Math.max(0, Math.min(reader.currentIndex, reader.activePages.length - 1));
  const startEl = root?.querySelector(`#webtoon-page-${startIndex}`) as HTMLElement | null;
  if (startEl && root) {
    const offset = startEl.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop;
    root.scrollTop = Math.max(0, offset);
  } else if (root) {
    root.scrollTop = 0;
  }
  measureMangaOffsets();
  // 主动解码新章节的当前页与紧随其后的几页：切换后用户看到的就是这一屏。
  const center = Math.min(reader.currentIndex, reader.activePages.length - 1);
  for (let index = Math.max(0, center); index <= Math.min(reader.activePages.length - 1, center + MANGA_VISIBLE_MARGIN); index++) {
    enqueueMangaDecode(index);
  }
}, { flush: 'post' });

watch(
  () => reader.layoutConfig.webtoonFit,
  () => {
    if (!isManga.value) return;
    scheduleMangaOffsetMeasure();
  }
);

watch(() => props.opening, opening => {
  if (!opening) {
    // 恢复尚未落位时不要碰进度：此时位置可能还在卷首，touchProgress 会把读到的页码存回第 1 页。
    if (isManga.value && pendingMangaRestore === null) {
      syncMangaScrollPosition();
      reader.touchProgress();
    }
  }
});

onBeforeUnmount(() => {
  disposed = true;
  if (openingFallbackTimer) {
    clearTimeout(openingFallbackTimer);
    openingFallbackTimer = null;
  }
  if (readingOperationTimer) window.clearTimeout(readingOperationTimer);
  boundsObserver?.disconnect();
  novelContentObserver?.disconnect();
  if (scrollRoot.value) {
    scrollRoot.value.removeEventListener('scroll', onScroll);
    scrollRoot.value.removeEventListener('load', onContentLoad, true);
  }
  if (scrollFrame) cancelAnimationFrame(scrollFrame);
  scrollFrame = 0;
  cancelQueuedWebtoonScroll();
  if (novelOffsetFrame) cancelAnimationFrame(novelOffsetFrame);
  novelOffsetFrame = 0;
  if (mangaOffsetFrame) cancelAnimationFrame(mangaOffsetFrame);
  mangaOffsetFrame = 0;
  novelOffsets = [];
  mangaPageOffsets = [];
  mangaImages = [];
  mangaDecodeQueue.clear();
  mangaDecoding.clear();
  mangaLoadedIndexes.clear();
  mangaDecodeActive = 0;
  if (reader.webtoonObserver) {
    reader.webtoonObserver.disconnect();
    reader.webtoonObserver = null;
  }
  reader.webtoonScrollBy = null;
  reader.webtoonScrollTo = null;
});
</script>
