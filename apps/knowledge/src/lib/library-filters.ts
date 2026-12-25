/** Shared catalog-list behavior, independent of the document UI. */
export interface LibraryEntry {
  title: string;
  keywords: string;
  topic: string;
  tags: string[];
  date: string;
}
export interface LibraryFilters {
  query: string;
  topic: string;
  tag: string;
}
export function matchesLibraryEntry(entry: LibraryEntry, filters: LibraryFilters): boolean {
  const words = filters.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return (!filters.topic || entry.topic.replace(/\/+$/, '') === filters.topic.replace(/\/+$/, '') || entry.topic.startsWith(filters.topic.replace(/\/+$/, '') + '/'))
    && (!filters.tag || entry.tags.includes(filters.tag))
    && words.every(word => entry.keywords.toLowerCase().includes(word));
}
export function compareLibraryEntries(a: LibraryEntry, b: LibraryEntry, sort: string): number {
  const title = () => a.title.localeCompare(b.title, 'zh-CN');
  if (sort === 'title') return title();
  if (!a.date && b.date) return 1;
  if (a.date && !b.date) return -1;
  return (sort === 'oldest' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)) || title();
}

export function paginate<T>(items: T[], requestedPage: number, requestedSize: number) {
  const size = [20,40,80].includes(requestedSize) ? requestedSize : 20;
  const totalPages = Math.max(1,Math.ceil(items.length/size));
  const page = Math.max(1,Math.min(totalPages,Number.isFinite(requestedPage)?Math.trunc(requestedPage):1));
  return {items:items.slice((page-1)*size,page*size),size,page,totalPages,total:items.length};
}
