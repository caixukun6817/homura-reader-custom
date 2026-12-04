import { computed } from 'vue';
import { matchesBookQuery, sortShelfBooks } from '../services/bookTitles.ts';
import { bookShelfCategory, shelfFormatFilters } from '../services/shelfSections.ts';
import { resolveBookFormat } from '../services/utils.ts';
import type { BookMetadata, ReadingProgress } from '../types.ts';

interface ShelfBooksOptions {
  books: () => BookMetadata[];
  category: () => string;
  query: () => string;
  sortKey: () => string;
  progress: () => Record<string, ReadingProgress>;
}

export function useShelfBooks(options: ShelfBooksOptions) {
  const ordered = computed(() => {
    const key = options.sortKey();
    return sortShelfBooks(options.books(), key, key === 'progress' ? options.progress() : undefined);
  });
  const byCategory = computed(() => {
    const keyword = options.query().trim();
    const books = keyword ? ordered.value.filter(book => matchesBookQuery(book, keyword)) : ordered.value;
    const groups = new Map<string, BookMetadata[]>([
      ['all', books], ['manga', []], ['novel', []], ['other', []],
      ...shelfFormatFilters.map(option => [option.value, []] as [string, BookMetadata[]])
    ]);
    for (const book of books) {
      groups.get(bookShelfCategory(book))!.push(book);
      groups.get(resolveBookFormat(book) ?? '')?.push(book);
    }
    return groups;
  });
  // 分类切换只取缓存列表，书目、排序或搜索变化时才重算。
  return computed(() => byCategory.value.get(options.category()) ?? byCategory.value.get('all')!);
}
