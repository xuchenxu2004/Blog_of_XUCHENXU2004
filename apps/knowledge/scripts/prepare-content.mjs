/** Convert the stable knowledge-source tree to Starlight's generated Markdown collection. */
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, renameSync, mkdtempSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import matter from 'gray-matter';
import { readCatalog } from '../catalog.mts';
import { tagSlug } from '../src/lib/tag-path.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const outputParent = join(root, 'src/content');
const output = join(outputParent, 'docs');
const ownership = '.generated-by-knowledge';
const catalog = readCatalog();

function stripLeadingTitle(body) {
  // Starlight emits the page title itself. Our source templates include it as a leading H1.
  return body.replace(/^\s*#\s+[^\r\n]+(?:\r?\n|$)/, '').replace(/^\s*\n/, '');
}
function writeDoc(staging, relative, meta, body) {
  const path = resolve(staging, relative);
  if (!path.startsWith(staging + '/')) throw new Error(`Unsafe generated path: ${relative}`);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, matter.stringify(body.trim() + '\n', meta));
}
function generateNode(staging, node) {
  const note = matter(readFileSync(join(root, node.relativePath), 'utf8'));
  const meta = { title: node.title, ...(node.description ? { description: node.description } : {}), sidebar: { order: node.order } };
  if (node.kind === 'topic' || note.data.aside === false) meta.tableOfContents = false;
  // Legacy component markers are rendered by the Starlight content override instead.
  const body = stripLeadingTitle(note.content).replace(/^\s*<TopicDirectory\s*\/\s*>\s*$/gm, '');
  writeDoc(staging, node.relativePath, meta, body);
  for (const child of node.children) generateNode(staging, child);
}

mkdirSync(outputParent, { recursive: true });
if (existsSync(output) && !existsSync(join(output, ownership))) {
  throw new Error('拒绝覆盖不属于生成器的 src/content/docs。请保留源 Markdown 于 topics/。');
}
const staging = mkdtempSync(join(outputParent, '.generated-docs-'));
try {
  writeFileSync(join(staging, ownership), 'Generated from apps/knowledge/topics; edit source Markdown instead.\n');
  // These are navigation pages, never individual knowledge documents or search hits.
  for (const relative of ['index.md', 'posts/index.md', 'categories/index.md', 'archives/index.md', 'tags/index.md', 'search/index.md', 'about/index.md', 'reading/index.md']) {
    const page = matter(readFileSync(join(root, relative), 'utf8'));
    writeDoc(staging, relative, {
      title: page.data.title,
      description: page.data.description,
      ...(relative === 'posts/index.md' ? { tableOfContents: false } : { template: 'splash' }),
      ...(relative === 'index.md' ? { hero: { title: page.data.title } } : {}),
      pagefind: false,
      prev: false,
      next: false,
    }, '');
  }
  const flatten = nodes => nodes.flatMap(node => [node, ...flatten(node.children)]);
  const tags = new Set(flatten(catalog).filter(node => node.kind === 'article').flatMap(node => node.tags));
  for (const tag of tags) writeDoc(staging, 'tags/'+tagSlug(tag)+'/index.md', {
    title: '标签：'+tag, description: '按标签浏览公开文档。', template:'splash', pagefind:false, prev:false, next:false,
  }, '');
  const guide = matter(readFileSync(join(root, 'guide/index.md'), 'utf8'));
  writeDoc(staging, 'guide/index.md', { title: guide.data.title || '内容维护指南' }, stripLeadingTitle(guide.content));
  for (const topic of catalog) generateNode(staging, topic);
  if (existsSync(output)) rmSync(output, { recursive: true });
  renameSync(staging, output);
  const generated = join(root, 'src/generated');
  mkdirSync(generated, { recursive: true });
  writeFileSync(join(generated, 'catalog.json'), JSON.stringify(catalog));
  console.log(`Starlight source synchronized: ${catalog.length} topics, ${catalog.reduce((count, topic) => count + topic.articleCount, 0)} public articles.`);
} finally {
  if (existsSync(staging)) rmSync(staging, { recursive: true });
}
