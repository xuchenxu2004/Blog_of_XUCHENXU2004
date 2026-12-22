import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import matter from 'gray-matter'

export const topicsRoot = fileURLToPath(new URL('./topics/', import.meta.url))

export interface CatalogNode {
  title: string
  description: string
  url: string
  kind: 'topic' | 'article'
  order: number
  tags: string[]
  created: string | null
  updated: string | null
  relativePath: string
  children: CatalogNode[]
  articleCount: number
}

function readDate(value: unknown) {
  return value instanceof Date && !Number.isNaN(+value)
    ? value.toISOString().slice(0, 10)
    : typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : null
}

function metadata(file: string, fallback: string, note = matter(readFileSync(file, 'utf8'))) {
  const { data, content } = note
  const title = typeof data.title === 'string' && data.title.trim() ? data.title : content.match(/^#\s+(.+)$/m)?.[1] || fallback
  return {
    title,
    description: typeof data.description === 'string' ? data.description : '',
    order: typeof data.order === 'number' && Number.isFinite(data.order) ? data.order : 9999,
    tags: Array.isArray(data.tags) ? [...new Set<string>(data.tags.filter((tag): tag is string => typeof tag === 'string' && Boolean(tag.trim())))] : [],
    created: readDate(data.created),
    updated: readDate(data.updated),
  }
}

function compare(a: CatalogNode, b: CatalogNode) {
  return a.order - b.order || a.title.localeCompare(b.title, 'zh-CN')
}

function containsMarkdown(dir: string): boolean {
  return readdirSync(dir, { withFileTypes: true }).some(entry => {
    if (entry.name.startsWith('.')) return false
    return entry.isDirectory()
      ? containsMarkdown(join(dir, entry.name))
      : entry.isFile() && entry.name.endsWith('.md')
  })
}

export function knowledgeIsPublished(data: Record<string, unknown>): boolean {
  return (data.publication === undefined || data.publication === 'published') && data.draft !== true
}

function readChildren(dir: string, prefix: string, excluded?: string[]): CatalogNode[] {
  const entries = readdirSync(dir, { withFileTypes: true })
  return entries
    .filter(entry => !entry.name.startsWith('.') && entry.name !== 'index.md')
    .flatMap((entry): CatalogNode[] => {
      const file = join(dir, entry.name)
      if (entry.isDirectory()) {
        // Every public topic is a Markdown index, so both its directory card
        // and the sidebar have a real destination.
        if (!readdirSync(file).includes('index.md')) {
          if (containsMarkdown(file)) {
            throw new Error('知识库分类须包含 index.md: ' + prefix + entry.name)
          }
          return []
        }
        const index = matter(readFileSync(join(file, 'index.md'), 'utf8'))
        if (!knowledgeIsPublished(index.data)) {
          excluded?.push(prefix + entry.name + '/index.md')
          return []
        }
        const relativePath = prefix + entry.name + '/index.md'
        const url = '/' + prefix + entry.name + '/'
        const children = readChildren(file, prefix + entry.name + '/', excluded)
        return [{
          ...metadata(join(file, 'index.md'), entry.name, index), relativePath, url,
          kind: 'topic', children,
          articleCount: children.reduce((sum, child) => sum + child.articleCount, 0),
        }]
      }
      if (!entry.isFile() || !entry.name.endsWith('.md')) return []
      const name = entry.name.slice(0, -3)
      const note = matter(readFileSync(file, 'utf8'))
      if (!knowledgeIsPublished(note.data)) {
        excluded?.push(prefix + entry.name)
        return []
      }
      return [{
        ...metadata(file, name, note), relativePath: prefix + entry.name,
        url: '/' + prefix + name, kind: 'article', children: [], articleCount: 1,
      }]
    })
    .sort(compare)
}

export function readCatalog(excluded?: string[]): CatalogNode[] {
  return readChildren(topicsRoot, 'topics/', excluded)
}

interface SidebarItem {
  text: string
  link: string
  items?: SidebarItem[]
  collapsed?: boolean
}
export function sidebarFor(node: CatalogNode): SidebarItem {
  return {
    text: node.title,
    link: node.url,
    ...(node.children.length > 0 ? { items: node.children.map(sidebarFor), collapsed: true } : {}),
  }
}
