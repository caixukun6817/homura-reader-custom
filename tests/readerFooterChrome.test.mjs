import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const footerSource = await readFile(new URL('../src/components/ReaderFooter.vue', import.meta.url), 'utf8');
const overlayStyles = await readFile(new URL('../src/assets/styles/overlays.css', import.meta.url), 'utf8');
const footerBubbleIndex = overlayStyles.indexOf('.md-reader-footer-bubble-page');
const chapterNavStart = overlayStyles.indexOf('.md-reader-chapter-nav {');
const chapterNavEnd = overlayStyles.indexOf('.md-reader-footer-pages {', chapterNavStart);
const chapterNavBlock = chapterNavStart >= 0 && chapterNavEnd > chapterNavStart ? overlayStyles.slice(chapterNavStart, chapterNavEnd) : '';
const mobileStart = overlayStyles.indexOf('@media (max-width: 899px)', footerBubbleIndex);
const mobileEnd = overlayStyles.indexOf('@media (max-width: 560px)', mobileStart);
const mobileBlock = mobileStart >= 0 && mobileEnd > mobileStart ? overlayStyles.slice(mobileStart, mobileEnd) : '';

test('阅读进度条跟随阅读菜单显示与自动隐藏', () => {
  assert.match(footerSource, /v-if="reader\.currentBook && ui\.readerChromeVisible"/);
  assert.match(footerSource, /<Transition[\s\S]*?enter-from-class="translate-y-2 opacity-0"[\s\S]*?leave-to-class="translate-y-2 opacity-0"/);
  assert.doesNotMatch(footerSource, /v-show="ui\.readerChromeEngaged"/);
});

test('章节切换控件使用清晰的方向按钮和当前章节信息', () => {
  assert.match(footerSource, /class="md-reader-chapter-nav-button is-prev"[\s\S]*?MdIcon name="chevron_left"/);
  assert.match(footerSource, /class="md-reader-chapter-nav-button is-next"[\s\S]*?MdIcon name="chevron_right"/);
  assert.match(footerSource, /md-reader-chapter-nav-button-label">\{\{ prevChapterLabel \}\}/);
  assert.match(footerSource, /md-reader-chapter-nav-button-label">\{\{ nextChapterLabel \}\}/);
  assert.match(footerSource, /md-reader-chapter-nav-kicker">\{\{ t\('当前章节'\) \}\}/);
  assert.doesNotMatch(footerSource, /name="skip_previous"|name="skip_next"/);
  assert.ok(chapterNavBlock, '应找到章节切换样式块');
  assert.match(chapterNavBlock, /\.md-reader-chapter-nav\s*\{[\s\S]*?display:\s*inline-grid;[\s\S]*?border-radius:\s*15px/);
  assert.match(chapterNavBlock, /\.md-reader-chapter-nav-divider\s*\{[\s\S]*?height:\s*18px/);
  assert.match(chapterNavBlock, /transform:\s*translateY\(-8px\)/);
  assert.match(overlayStyles, /@media \(max-width: 560px\)[\s\S]*?grid-template-columns:\s*auto\s+1px\s+auto/);
});

test('阅读进度条与原版 MD3 滑杆统一', () => {
  assert.match(overlayStyles, /\.md-reader-footer-track-rail\s*\{[\s\S]*?background-color:\s*var\(--md-secondary-container\);[\s\S]*?radial-gradient\(circle,\s*var\(--md-primary\)/);
  assert.match(overlayStyles, /\.md-reader-footer-track-fill\s*\{[\s\S]*?background-color:\s*var\(--md-primary\);[\s\S]*?var\(--md-on-primary\)/);
  assert.match(overlayStyles, /\.md-reader-footer-thumb\s*\{[\s\S]*?width:\s*4px;\s*height:\s*16px;[\s\S]*?background:\s*var\(--md-primary\)/);
  assert.match(overlayStyles, /\.md-reader-footer-track\.is-dragging \.md-reader-footer-track-rail,[\s\S]*?height:\s*12px/);
});

test('触屏滑动进度时立即显示并实时更新目标页', () => {
  assert.match(footerSource, /const seeking = computed\(\(\) => scrubbing\.value \|\| keyboardFocus\.value\)/);
  assert.match(footerSource, /<div v-if="seeking" class="md-reader-footer-bubble"/);
  const pointerDownStart = footerSource.indexOf('function onPointerDown');
  const touchStart = footerSource.indexOf("if (event.pointerType !== 'mouse') {", pointerDownStart);
  const touchEnd = footerSource.indexOf('\n  }\n  scrubbing.value = true;', touchStart);
  assert.ok(touchStart >= 0 && touchEnd > touchStart, '应找到触屏开始拖动逻辑');
  const touchStartBlock = footerSource.slice(touchStart, touchEnd);
  assert.match(touchStartBlock, /scrubbing\.value = true/);
  assert.match(touchStartBlock, /setSliderFromPointer\(event\.clientX\)/);
  assert.match(footerSource, /if \(touchPointerActive && event\.pointerId === activePointerId\)[\s\S]*?setSliderFromPointer\(event\.clientX\)/);
  assert.match(footerSource, /if \(commitValue\) commit\(\);/);
  assert.doesNotMatch(footerSource, /touchHoldTimer|touchHoldPending|touchScrubActive/);
});

test('手机只抬高并收窄进度轨道，页脚不改成悬浮卡片', () => {
  assert.ok(mobileBlock, '应找到手机底栏样式块');
  assert.match(mobileBlock, /\.md-reader-footer-track\s*\{\s*position:\s*absolute;\s*right:\s*44px;\s*bottom:\s*calc\(28px\s*\+\s*env\(safe-area-inset-bottom/);
  assert.match(mobileBlock, /padding:\s*6px\s+32px\s+calc\(30px\s*\+\s*env\(safe-area-inset-bottom/);
  assert.match(mobileBlock, /pointer-events:\s*none/);
  assert.doesNotMatch(mobileBlock, /border-radius:\s*18px|backdrop-filter|box-shadow:/);
});
