/* ============================================================================
   HOMURA · 纯文本分章规则
   ----------------------------------------------------------------------------
   中文网文的章节标题格式极杂：序号可能是阿拉伯数字或汉字数字，「章/节/卷/话/
   回/集」常混用，前面还可能带【】、★、●、〔〕等装饰，另有「番外」「序章」
   「上部」「尾声」这类无序号标题。旧实现只认「第N[章节卷回话]」开头、且要求整行
   短于 40 字，导致大部分真实文件退化成「开始」一章。
   这里只做纯粹的文本判定，不碰 DOM，便于单测覆盖。
   ========================================================================== */

// 汉字数字：含「两」「〇」等常见写法，覆盖「第一百二十三章」这类长序号。
const CJK_DIGITS = '0-9０-９零〇一二三四五六七八九十百千万两壹贰叁肆伍陆柒捌玖拾佰仟';
// 章节单位，按真实网文语料补齐：章/节/卷/回/话/集/篇/幕/部。
const CHAPTER_UNITS = '章节卷回话集篇幕部';

// 标题两侧常见的装饰符号：★●◆■【】〔〕[]（）()《》<>「」等。
const DECORATION_CHARS = '\\s\\u3000★☆●○◆◇■□▲△▼▽※·•\\-—–_=~～>》\\[\\]【】〔〕（）()「」『』《》〈〉<>';
// 行首连续装饰（含半角/全角括号与空格）。
const LEADING_DECORATION = new RegExp(`^[${DECORATION_CHARS}]+`);
// 行尾连续装饰。
const TRAILING_DECORATION = new RegExp(`[${DECORATION_CHARS}]+$`);
// 包裹整行的成对括号：【第一章】开端 → 内部先剥一层再判断。
const WRAPPED_BRACKET = /^[【〔\[（(「『《〈]\s*([^】〕\]）)」』》〉]{1,40})\s*[】〕\]）)」』》〉]\s*(.*)$/;

const NUMBERED_CHAPTER = new RegExp(`^第\\s*[${CJK_DIGITS}]+\\s*[${CHAPTER_UNITS}]`);
// 无序号但独立的章节名；「番外一」「番外篇 3」都要认。
const STANDALONE_UNITS = new RegExp(
  '^(?:序章|序言|序幕|楔子|引子|前言|自序|后记|尾声|终章|完本感言|后日谈'
  + `|番外(?:篇)?\\s*[${CJK_DIGITS}]{0,7}`
  + `|外传\\s*[${CJK_DIGITS}]{0,7}`
  + `|前传\\s*[${CJK_DIGITS}]{0,7}`
  + '|正篇|上部|中部|下部|上篇|中篇|下篇|上卷|中卷|下卷'
  + '|final|epilogue|prologue|afterword|interlude)(?:[\\s\\u3000:：·•\\-—、].*)?$',
  'i'
);

const ENGLISH_CHAPTER = /^(?:chapter|chap\.?|ch\.?|part|volume|vol\.?)\s*[0-9ivxlcdm]+(?:\b|[.:：\s])/i;
// 「ch00001」「CH_12」「ep03」这类紧凑编号目录名（漫画打包工具常见），大小写混排也算。
const COMPACT_CHAPTER = /^(?:ch|chap|chapter|ep|episode|vol|volume)[\s_\-.]*[0-9]{1,5}(?:[\s_\-].*)?$/i;
// 「1. 开端」「12、发展」这类纯数字序号，必须带分隔符才认。
const NUMERIC_ORDINAL = /^[0-9０-９]{1,4}\s*[.、．:：)）]\s*\S/;
// 「一、开端」这类汉字序号。
const CJK_ORDINAL = new RegExp(`^[${CJK_DIGITS}]{1,7}\\s*[、.．:：]\\s*\\S`);
// 「（一）」「(1)」括号序号。
const PAREN_ORDINAL = /^[（(]\s*[0-9０-９零〇一二三四五六七八九十百千万两]{1,7}\s*[）)]\s*\S/;

// 「第N章」后面紧跟的正文语气词：出现这些说明是句子而非标题。
// 例如「第一章的写作手法……」「第一章就说明……」。
const SENTENCE_TAILS = /^(的|是|中|里|内|讲|说|写|让|使|把|被|也|还|就|都|却|只|在|从|对|给|和|与|及|或|而|但|所以|因为|如果|虽然|已经|开始变得)/;
// 标题里允许出现的标点；出现句号/问号/叹号说明是正文。
const PROSE_PUNCTUATION = /[。！？；]/;

const MAX_CHAPTER_TITLE_LENGTH = 48;
const MAX_NUMBERED_TITLE_LENGTH = 64;

export interface ChapterLineMatch {
  title: string;
}

function normalizeLine(line: string): string {
  return line.replace(/^\uFEFF/, '').trim().replace(/[\s\u3000]+/g, ' ').trim();
}

function stripDecorations(text: string): string {
  let current = text;
  for (let i = 0; i < 4; i++) {
    const next = current.replace(LEADING_DECORATION, '').replace(TRAILING_DECORATION, '').trim();
    if (next === current) break;
    current = next;
  }
  return current;
}

/**
 * 判断一行文本是否是章节标题行。
 * 返回 null 表示不是标题；返回对象附带夹带装饰时的原始标题文本。
 */
export function matchChapterHeading(rawLine: string): ChapterLineMatch | null {
  const line = normalizeLine(rawLine);
  if (!line) return null;
  if (PROSE_PUNCTUATION.test(line)) return null;

  // （一）初见 / (1) 序章：整行以括号序号开头时，括号本身就是序号的一部分，
  // 必须在剥装饰之前判断，否则括号会被当成装饰去掉。
  if (line.length <= 32 && PAREN_ORDINAL.test(line)) return { title: line };

  // 【第一章】开端 这类，先拆掉外层括号再判断内部。
  let core = line;
  const wrapped = WRAPPED_BRACKET.exec(stripDecorations(line));
  if (wrapped) {
    const inner = wrapped[1].trim();
    const rest = wrapped[2].trim();
    core = rest ? `${inner} ${rest}` : inner;
  }
  core = stripDecorations(core);
  if (!core) return null;

  // 带序号的标题优先级最高：「第N章」本身就是强信号，副标题可以稍长。
  if (core.length <= MAX_NUMBERED_TITLE_LENGTH) {
    const numbered = NUMBERED_CHAPTER.exec(core);
    if (numbered) {
      const rest = core.slice(numbered[0].length).trim();
      // 「第一章的写作手法…」这类是句子：序号后没有分隔、且紧跟语气词。
      if (rest && !/^[\s\u3000:：·•\-—、]/.test(core.slice(numbered[0].length))
        && SENTENCE_TAILS.test(rest)) {
        return null;
      }
      if (core.length <= MAX_CHAPTER_TITLE_LENGTH || rest) return { title: line };
    }
  }

  if (core.length <= MAX_CHAPTER_TITLE_LENGTH) {
    if (COMPACT_CHAPTER.test(core)) return { title: line };
    if (STANDALONE_UNITS.test(core)) return { title: line };
    if (ENGLISH_CHAPTER.test(core)) return { title: line };
  }

  // 无单位的纯序号样式只在行足够短时认，降低误判。
  if (core.length <= 32) {
    if (NUMERIC_ORDINAL.test(core)) return { title: line };
    if (CJK_ORDINAL.test(core) && core.length <= 20) return { title: line };
    if (PAREN_ORDINAL.test(core)) return { title: line };
  }

  return null;
}
