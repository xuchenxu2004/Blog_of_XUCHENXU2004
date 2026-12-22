import { createHash, randomUUID } from 'node:crypto';
import { existsSync, lstatSync, mkdirSync, readFileSync, writeFileSync, renameSync, unlinkSync, readdirSync, createReadStream } from 'node:fs';
import { dirname, basename, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { readCatalog } from '../../apps/knowledge/.vitepress/catalog.mts';
import { imageInputs, optimizeImage, mediaKey, isImageExtension, IMAGE_PROFILES, MEDIA_LIMITS } from './media.mjs';

export const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const slugPattern = /^[a-z0-9][a-z0-9-]{0,79}$/;
const reserved = new Set(['index', 'template', 'readme']);
const kinds = new Set(['private', 'knowledge', 'blog', 'info']);
export const inboxStatuses = ['unread', 'reading', 'processed', 'archived'];
export const publicationStatuses = ['draft','published','archived'];
const siteFolders = {blog:'apps/blog/src/content/posts',info:'apps/info/src/content/resources',knowledge:'apps/knowledge/topics'};
function publicationOf(kind, data) {
  if (data.publication !== undefined && !publicationStatuses.includes(data.publication)) throw new Error('文章发布状态不合法。');
  if (data.publication === 'archived' || data.publication === 'draft') return data.publication;
  if ((kind === 'blog' && data.draft !== false) || (kind === 'info' && data.published !== true) || (kind === 'knowledge' && data.draft === true)) return 'draft';
  return 'published';
}
const templateFiles = {
  private: '01-互联网信息收集.md',
  knowledge: '02-知识笔记.md',
  blog: '03-博客文章.md',
  info: '04-精选资源.md',
};
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

function text(value, name, max, required = true) {
  if (value == null && !required) return '';
  if (typeof value !== 'string') throw new Error(name + '格式不正确。');
  const result = value.trim();
  if ((required && !result) || result.length > max) throw new Error(name + '不能为空或超过 ' + max + ' 字符。');
  return result;
}
function date(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error('请填写有效的 YYYY-MM-DD 日期。');
  const parsed = new Date(value + 'T00:00:00Z');
  if (Number.isNaN(+parsed) || parsed.toISOString().slice(0, 10) !== value) throw new Error('日期不存在。');
  return value;
}
function url(value, required = true) {
  const cleaned = text(value, '来源网址', 2000, required);
  if (!cleaned) return '';
  let parsed;
  try { parsed = new URL(cleaned); } catch { throw new Error('来源网址需为完整的 HTTP 或 HTTPS 链接。'); }
  if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password) throw new Error('来源网址仅支持不含登录凭证的 HTTP 或 HTTPS 链接。');
  return cleaned;
}
const tagKey = tag => tag.normalize('NFKC').trim().replace(/^#+\s*/, '').replace(/\s+/g, ' ').toLowerCase();
function tagLabel(value) {
  const cleaned = text(value, '标签', 60).normalize('NFKC').replace(/^#+\s*/, '').trim().replace(/\s+/g, ' ');
  if (!cleaned || cleaned.length > 60 || /[,，\u0000-\u001f]/.test(cleaned)) throw new Error('标签不能为空、含逗号或控制字符。');
  return cleaned;
}
function tagVocabulary() {
  const items = JSON.parse(readFileSync(safePath('tools/publisher/tag-presets.json'), 'utf8'));
  if (!Array.isArray(items)) throw new Error('标签预设须为数组。');
  const aliases = new Map();
  const names = [];
  for (const item of items) {
    const name = tagLabel(item.name);
    if (!Array.isArray(item.aliases)) throw new Error('标签别名须为数组。');
    names.push(name);
    for (const value of [name, ...item.aliases]) {
      const key = tagKey(tagLabel(value));
      if (aliases.has(key) && aliases.get(key) !== name) throw new Error('标签别名重复：' + value);
      aliases.set(key, name);
    }
  }
  return { names, aliases };
}
export function normalizeTags(value, vocabulary = tagVocabulary()) {
  if (!Array.isArray(value) || value.length > 30) throw new Error('标签格式不正确或超过 30 项。');
  const unique = new Map();
  for (const raw of value) {
    const label = tagLabel(raw);
    const name = vocabulary.aliases.get(tagKey(label)) || label;
    if (!unique.has(tagKey(name))) unique.set(tagKey(name), name);
  }
  return [...unique.values()];
}
function safePath(relative) {
  if (typeof relative !== 'string' || relative.includes('\\') || relative.startsWith('/') || relative.split('/').some(part => !part || part === '.' || part === '..')) throw new Error('不允许的文件路径。');
  const result = resolve(ROOT, relative);
  if (!result.startsWith(resolve(ROOT) + sep)) throw new Error('路径超出项目目录。');
  let prefix = ROOT;
  for (const part of relative.split('/')) {
    prefix = resolve(prefix, part);
    try {
      if (lstatSync(prefix).isSymbolicLink()) throw new Error('不允许写入符号链接指向的位置。');
    } catch (e) { if (e.code !== 'ENOENT') throw e; }
  }
  return result;
}
function existing(relative) {
  const file = safePath(relative);
  if (!existsSync(file)) return null;
  if (!lstatSync(file).isFile()) throw new Error('目标位置不是普通文件。');
  const data = readFileSync(file);
  return { data, digest: hash(data) };
}
// Only content eligible for the public sites contributes tag suggestions.
function siteContent(site, collection, isPublished) {
  const documents = [];
  function collect(dir) {
    for (const entry of readdirSync(safePath(dir), { withFileTypes: true })) {
      if (entry.name.startsWith('.')) continue;
      const path = dir + '/' + entry.name;
      if (entry.isDirectory()) collect(path);
      else if (entry.isFile() && entry.name.endsWith('.md')) {
        // A malformed or unfinished document should not block the editing UI.
        try {
          const { data } = readNote(readFileSync(safePath(path), 'utf8'));
          if (isPublished(data)) documents.push(data);
        } catch {}
      }
    }
  }
  collect('apps/' + site + '/src/content/' + collection);
  return documents;
}
function siteCategories(site, documents) {
  const defaults = JSON.parse(readFileSync(safePath('apps/' + site + '/src/categories.json'), 'utf8'));
  if (!Array.isArray(defaults) || defaults.some(label => typeof label !== 'string' || !label.trim() || label !== label.trim() || label.length > 80)) throw new Error(site + ' 的 categories.json 必须是有效的分类名称数组。');
  const used = new Set(documents.map(data => data.category).filter(value => typeof value === 'string' && value.trim()));
  return [...new Set([...defaults, ...[...used].sort((a, b) => a.localeCompare(b, 'zh-CN'))])];
}
function tagSuggestions(documents) {
  const vocabulary = tagVocabulary();
  const found = new Map(vocabulary.names.map(label => [tagKey(label), { label, count: 0 }]));
  for (const doc of documents) {
    if (!Array.isArray(doc.tags)) continue;
    // Ignore malformed legacy values individually without excluding the whole article.
    const seen = new Set();
    for (const raw of doc.tags) {
      try {
        const [label] = normalizeTags([raw], vocabulary);
        const key = tagKey(label);
        if (seen.has(key)) continue;
        seen.add(key);
        if (!found.has(key)) found.set(key, { label, count: 0 });
        found.get(key).count++;
      } catch {}
    }
  }
  return [...found.values()].sort((a,b)=>b.count-a.count || a.label.localeCompare(b.label,'zh-CN'));
}
export function catalog() {
  const topics = [];
  const knowledge = [];
  const collect = (nodes, ancestors = []) => {
    for (const node of nodes) {
      if (node.kind !== 'topic') { knowledge.push(node); continue; }
      const trail = [...ancestors, node.title];
      topics.push({ path: node.relativePath.replace(/\/index\.md$/, ''), label: trail.join(' / ') });
      collect(node.children, trail);
    }
  };
  collect(readCatalog());
  const blog = siteContent('blog', 'posts', data => publicationOf('blog',data) === 'published');
  const info = siteContent('info', 'resources', data => publicationOf('info',data) === 'published');
  return {
    topics,
    blogCategories: siteCategories('blog', blog),
    resourceCategories: siteCategories('info', info),
    tagSuggestions: tagSuggestions([...knowledge, ...blog, ...info]),
  };
}

// Only plain YAML frontmatter is accepted. Do not evaluate other frontmatter engines.
function readNote(raw) {
  if (typeof raw !== 'string' || raw.length > 500_000) throw new Error('仅支持小于 500 KB 的 UTF-8 Markdown 文档。');
  const normalized = raw.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const first = normalized.split('\n', 1)[0];
  if (first.startsWith('---') && first.trim() !== '---') throw new Error('不支持非 YAML 格式的 Frontmatter。');
  let result = { data: {}, content: normalized };
  if (first.trim() === '---') {
    if (!/^---\s*$/m.test(normalized.slice(first.length + 1))) throw new Error('Frontmatter 缺少结束分隔线。');
    result = matter(normalized, { language: 'yaml' });
  }
  return result;
}
export function parseImport(raw, fileName = '') {
  const result = readNote(raw);
  const data = result.data;
  const string = key => typeof data[key] === 'string' ? data[key] : '';
  const readDate = value => value instanceof Date && !Number.isNaN(+value) ? value.toISOString().slice(0, 10) : typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : '';
  const stem = basename(String(fileName), '.md');
  const inferredSlug = stem.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
  const requestedSlug = string('slug');
  const suitableSlug = value => slugPattern.test(value) && !reserved.has(value);
  const suggestedKind = kinds.has(string('publish_to')) ? string('publish_to') : '';
  const dates = Object.fromEntries(['captured','created','updated','date','added'].map(key=>[key,readDate(data[key])]).filter(([,value])=>value));
  return {
    title: string('title') || result.content.match(/^#\s+(.+)$/m)?.[1] || stem,
    description: string('description') || string('summary'),
    date: dates.captured || dates.date || dates.added || dates.updated || dates.created || '',
    dates,
    category: string('category') || string('type'),
    url: string('url') || string('source'),
    tags: Array.isArray(data.tags) ? data.tags.filter(t => typeof t === 'string') : typeof data.tags === 'string' ? data.tags.split(/[,，]/).map(s=>s.trim()) : [],
    slug: suitableSlug(requestedSlug) ? requestedSlug : suitableSlug(inferredSlug) ? inferredSlug : '',
    suggestedKind,
    topic: string('topic'),
    order: Number.isSafeInteger(data.order) && data.order >= 0 && data.order <= 9999 ? data.order : 100,
    status: inboxStatuses.includes(string('status')) ? string('status') : 'unread',
    body: result.content.trim(),
    ignoredFields: Object.keys(data).filter(key => !['title','description','summary','created','updated','date','added','captured','category','type','url','source','tags','order','publish_to','slug','topic','status'].includes(key)),
  };
}

export function getTemplate(kind) {
  if (!kinds.has(kind)) throw new Error('请选择有效的模板。');
  const name = templateFiles[kind];
  const raw = readFileSync(safePath('templates/obsidian/' + name), 'utf8');
  const note = parseImport(raw, name);
  return { name, body: note.body, category: note.category, order: note.order };
}

function inboxPath(slug) {
  if (typeof slug !== 'string' || !slugPattern.test(slug) || reserved.has(slug)) throw new Error('收件记录名称不合法。');
  return 'private-inbox/entries/' + slug + '.md';
}
export function getInboxEntry(slug) {
  const relative = inboxPath(slug);
  const record = existing(relative);
  if (!record) throw new Error('收件记录已不存在。');
  const note = parseImport(record.data.toString('utf8'), slug + '.md');
  return { ...note, slug, digest: record.digest, relative };
}
export function listInbox() {
  const directory = safePath('private-inbox/entries');
  if (!existsSync(directory)) return { entries: [], skipped: 0 };
  const entries = [];
  let skipped = 0;
  for (const file of readdirSync(directory, { withFileTypes: true })) {
    if (!file.isFile() || !file.name.endsWith('.md')) continue;
    try {
      const { slug, title, description, date, category, url, tags, status } = getInboxEntry(basename(file.name, '.md'));
      entries.push({ slug, title, description, date, category, url, tags, status });
    } catch { skipped++; }
  }
  entries.sort((a,b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, 'zh-CN') || a.slug.localeCompare(b.slug));
  return { entries, skipped };
}
export function setInboxStatus(slug, expectedDigest, status) {
  if (!inboxStatuses.includes(status)) throw new Error('收件记录状态不合法。');
  const relative = inboxPath(slug);
  const old = existing(relative);
  if (!old || old.digest !== expectedDigest) throw new Error('原收件记录已发生变化，请重新加载后再更新状态。');
  const note = readNote(old.data.toString('utf8'));
  if (note.data.status === status) return { path: relative, backup: null, digest: old.digest, status };
  const markdown = matter.stringify(note.content, { ...note.data, status });
  const result = commit({ relative, markdown, previousDigest: old.digest, assets: [] }, true);
  return { ...result, status, digest: hash(Buffer.from(markdown)) };
}

function mapOutsideCode(body, transform) {
  let fence = null;
  return body.split('\n').map(line => {
    const marker = line.match(/^\s{0,3}(`{3,}|~{3,})/);
    if (marker) {
      if (!fence) fence = { char: marker[1][0], length: marker[1].length };
      else if (marker[1][0] === fence.char && marker[1].length >= fence.length && /^\s{0,3}(?:`{3,}|~{3,})\s*$/.test(line)) fence = null;
      return line;
    }
    if (fence || /^ {4}|^\t/.test(line)) return line;
    // Preserve normal inline code spans; other text is subject to checks.
    return line.split(/(`+[^`]*`+)/g).map((segment, i) => i % 2 ? segment : transform(segment)).join('');
  }).join('\n');
}

async function preparePublicBody(body, files, kind, slug, topic, profile = 'standard') {
  if (!Object.hasOwn(IMAGE_PROFILES, profile)) throw new Error('请选择有效的图片输出策略。');
  const selected = imageInputs(files);
  const assets = new Map();
  const errors = new Set();
  const warnings = [];
  const placeholderPrefix = '/media/_xu-preview-' + randomUUID() + '/';
  const encodes = new Map();
  const reusedPaths = new Set();
  const mediaFolder = kind === 'knowledge'
    ? 'media/' + topic.replace(/^topics\//, '') + '/' + slug
    : 'media/' + slug;
  function replaceImage(ref, alt) {
    const original = ref.trim().replace(/^<|>$/g, '');
    // Existing site images are allowed for revisions, but never follow an arbitrary local filesystem path.
    if (original.startsWith('/') && !original.startsWith('//')) {
      const relative = 'apps/' + kind + '/public' + original;
      try { if (isImageExtension(original) && existing(relative)) { reusedPaths.add(original); return original; } } catch {}
      errors.add('公开图片路径不存在或不安全，请选择原图并改为相对文件名：' + original);
      return original;
    }
    let clean = original;
    try { clean = decodeURIComponent(clean); } catch {}
    if (/^(?:[a-z]+:|\/\/)/i.test(clean) || clean.includes('\\')) {
      errors.add('远程图片或本机绝对地址需要先下载、选择图片后改为相对文件名：' + original);
      return original;
    }
    if (clean.startsWith('/')) { errors.add('请勿使用本机绝对图片地址：' + original); return original; }
    const key = mediaKey(clean.split('/').at(-1));
    const image = selected.get(key);
    if (!image) { errors.add('未选择图片：' + original); return original; }
    image.used = true;
    if (!image.placeholder) image.placeholder = placeholderPrefix + encodes.size + '.webp';
    encodes.set(image.placeholder, image);
    if (!alt.trim() || alt === '图片') warnings.push('图片缺少具体替代文字，请确认可访问性：' + image.name);
    return image.placeholder;
  }
  let converted = mapOutsideCode(body, segment => {
    let next = segment.replace(/!\[\[([^\]\n]+)\]\]|!\[([^\]\n]*)\]\(\s*(<[^>]+>|[^)\s]+)(?:\s+["'][^"']*["'])?\s*\)/g, (_, wiki, alt, ref) => {
      if (wiki) {
        const [name,caption]=wiki.split('|');
        const alternative=(caption && !/^\d+(?:x\d+)?$/.test(caption) ? caption : '图片').replace(/[\[\]]/g,'');
        return '!['+alternative+']('+replaceImage(name,alternative)+')';
      }
      return '![' + alt + '](' + replaceImage(ref, alt) + ')';
    });
    if (/\[\[[^\]]+\]\]/.test(next)) errors.add('含未转换的 Obsidian 双链；请改为已公开的网页链接或普通文字。');
    if (/!\[[^\]]*\]\[[^\]]*\]/.test(next)) errors.add('暂不支持引用式图片，请改为 ![说明](图片文件名)。');
    if (/!\[[^\]]*\]\(\s*[^)]+\s+[^)"']+\)/.test(next)) errors.add('图片路径含空格时请使用 ![说明](<图片文件名>)。');
    if (/<\/?(?:[A-Za-z][A-Za-z0-9-]*)(?:\s|\/?>)/.test(next) || /<!--[\s\S]*|\{\{/.test(next)) errors.add('含原始 HTML、Vue 模板或隐藏注释；请转换为普通 Markdown 或移入代码块后再公开。');
    if (/\]\(\s*(?:javascript|file|data|vscode|obsidian):/i.test(next)) errors.add('含不适合公开网站的本机或可执行链接，请改为公开 HTTPS 链接。');
    if (/\]\(\s*(?![a-z]+:|\/|#)[^)]*\.md(?:[#?][^)]*)?\)/i.test(next)) warnings.push('含相对 Markdown 链接，请检查目标文档也已公开且路径正确。');
    return next;
  });
  for (const file of selected.values()) if (!file.used) warnings.push('未被正文引用，不会复制：' + file.name);
  if (errors.size) throw new Error([...errors].join('\n'));
  let total = 0;
  const outputByOriginal = new Map();
  for (const [placeholder, image] of encodes) {
    const digest=hash(image.bytes)+':'+image.expectedFormat;
    let output=outputByOriginal.get(digest);
    if (!output) { output=await optimizeImage(image,profile); outputByOriginal.set(digest,output); }
    const destName = hash(output.bytes).slice(0, 20) + output.ext;
    const publicUrl = '/' + mediaFolder + '/' + destName;
    const relative = 'apps/' + kind + '/public' + publicUrl;
    const same=assets.get(relative);
    if (same) same.sources.push(image.name);
    else {
      total+=output.bytes.length;
      if(total>MEDIA_LIMITS.outputTotal)throw new Error('处理后的公开图片合计超过 12 MB，请分批发表或选择较小输出策略。');
      const old=existing(relative);
      if(old && !old.data.equals(output.bytes))throw new Error('同名图片文件已有不同内容，请先检查：'+relative);
      assets.set(relative, { ...output, relative, source: image.name, sources:[image.name], alreadyExists: Boolean(old) });
    }
    converted=converted.replaceAll(placeholder,publicUrl);
  }
  if (assets.size) warnings.push('新写入的图片已重新编码为 WebP，并检查不含原图 EXIF、IPTC、XMP 信息。请仍然检查画面本身有无私人信息或水印。');
  if (reusedPaths.size) warnings.push('沿用 '+reusedPaths.size+' 张站内既有图片，未重新编码或检查其历史元数据。');
  return { body: converted, assets: [...assets.values()], warnings: [...new Set(warnings)] };
}
function publicMarkdown(body, title, kind) {
  if (kind === 'knowledge') {
    // VitePress expects a real Markdown H1; align an existing first H1 with metadata.
    const first = body.match(/^\s*#\s+[^\n]+\n?/);
    const heading = title.replace(/[\\`*_#\[\]]/g, char => '\\' + char).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\{/g, '&#123;').replace(/\}/g, '&#125;');
    return first ? '# ' + heading + '\n\n' + body.slice(first[0].length).trimStart() : '# ' + heading + '\n\n' + body;
  }
  // The Astro article layout renders the H1 from frontmatter.
  return body.replace(/^\s*#\s+[^\n]+\n?/, '').trimStart();
}
export async function prepare(input) {
  if (!input || !kinds.has(input.kind)) throw new Error('请选择内容去向。');
  const { kind } = input;
  const slug = text(input.slug, '文件名', 80);
  if (!slugPattern.test(slug) || reserved.has(slug)) throw new Error('文件名请使用小写英文字母、数字和连字符，不可为 index、template 或 readme。');
  const title = text(input.title, '标题', 180);
  if (/[\r\n\t]/.test(title)) throw new Error('标题需为单行文字。');
  const description = text(input.description, '摘要', 500, kind !== 'private');
  const selectedDate = date(input.date);
  const currentCatalog = kind !== 'private' || input.suggestedKind === 'knowledge' ? catalog() : null;
  const vocabulary = tagVocabulary();
  for (const item of currentCatalog?.tagSuggestions ?? []) {
    if (item.count && !vocabulary.aliases.has(tagKey(item.label))) vocabulary.aliases.set(tagKey(item.label), item.label);
  }
  const selectedTags = normalizeTags(input.tags ?? [], vocabulary);
  const body = text(input.body ?? '', '正文', 500_000, kind === 'knowledge' || kind === 'blog');
  let relative, data, content, assets = [], warnings = [];
  if (kind === 'knowledge') {
    const topic = text(input.topic, '知识分类', 500);
    if (!currentCatalog.topics.some(t => t.path === topic)) throw new Error('请选择存在的知识库分类。');
    relative = 'apps/knowledge/' + topic + '/' + slug + '.md';
    const order = Number(input.order ?? 100);
    if (!Number.isSafeInteger(order) || order < 0 || order > 9999) throw new Error('排序值需为 0–9999 的整数。');
    const prepared = await preparePublicBody(body, input.images ?? [], kind, slug, topic, input.imageProfile ?? 'standard');
    ({ assets, warnings } = prepared);
    content = publicMarkdown(prepared.body, title, kind);
    data = { title, description, order, tags: selectedTags, updated: selectedDate };
  } else if (kind === 'blog') {
    relative = 'apps/blog/src/content/posts/' + slug + '.md';
    const category = text(input.category, '博客分类', 80);
    const prepared = await preparePublicBody(body, input.images ?? [], kind, slug, '', input.imageProfile ?? 'standard');
    ({ assets, warnings } = prepared);
    content = publicMarkdown(prepared.body, title, kind);
    if (!content.trim()) throw new Error('博客正文不能只有标题。');
    data = { title, description, date: selectedDate, category, tags: selectedTags, draft: false };
  } else if (kind === 'info') {
    relative = 'apps/info/src/content/resources/' + slug + '.md';
    data = { title, description, url: url(input.url), category: text(input.category, '资源类别', 80), tags: selectedTags, added: selectedDate, published: true };
    content = '';
    if (body) warnings.push('公开信息库仅保存标题、摘要、来源链接、分类和标签，不复制正文。');
    if (input.images?.length) warnings.push('信息库不会复制所选图片。');
  } else {
    relative = inboxPath(slug);
    const status = input.status ?? 'unread';
    if (!inboxStatuses.includes(status)) throw new Error('收件记录状态不合法。');
    data = { title, ...(description ? { description } : {}), ...(input.url ? { url: url(input.url, false) } : {}), captured: selectedDate, type: text(input.category ?? 'article', '资源类别', 80, false) || 'article', tags: selectedTags, status };
    if (kinds.has(input.suggestedKind) && input.suggestedKind !== 'private') {
      data.publish_to = input.suggestedKind;
      if (input.suggestedKind === 'knowledge' && currentCatalog.topics.some(t => t.path === input.topic)) {
        data.topic = input.topic;
        const order = Number(input.order ?? 100);
        if (Number.isSafeInteger(order) && order >= 0 && order <= 9999) data.order = order;
      }
    }
    content = body;
    if (data.url) {
      const duplicate = listInbox().entries.find(entry => entry.slug !== slug && entry.url === data.url);
      if (duplicate) warnings.push('收件箱已有相同来源网址：' + duplicate.title + '（' + duplicate.slug + '）。请确认是否重复收藏。');
    }
    if (input.images?.length) throw new Error('私人收件箱目前仅保存 Markdown 和来源链接；附件请继续保留在 Obsidian 中。');
  }
  if (kind === 'knowledge' || kind === 'blog') {
    const source = url(input.url ?? '', false);
    if (source) {
      data.url = source;
      const normalized = new URL(source).href;
      if (!content.includes(source) && !content.includes(normalized)) {
        content += '\n\n## 参考来源\n\n- <' + normalized + '>';
        warnings.push('已将来源网址附在正文末尾，请确认网址可公开。');
      }
    }
  }
  const old = existing(relative);
  if (input.editPath !== undefined || input.editDigest !== undefined) {
    if (kind === 'private' || input.editPath !== relative || typeof input.editDigest !== 'string' || old?.digest !== input.editDigest)
      throw new Error('载入的文章路径或版本已变化，请重新载入后再编辑。');
  }
  let publication = null;
  if (kind !== 'private') {
    const previousData = old ? readNote(old.data.toString('utf8')).data : {};
    const previousPublication = old ? publicationOf(kind,previousData) : null;
    publication = input.publication ?? previousPublication ?? 'draft';
    if (!publicationStatuses.includes(publication)) throw new Error('请选择有效的发布状态。');
    data.publication = publication;
    if (kind === 'blog') data.draft = publication !== 'published';
    if (kind === 'info') data.published = publication === 'published';
    if (kind === 'knowledge' && Object.hasOwn(previousData,'draft')) data.draft = publication !== 'published';
    if (old && previousPublication !== publication) warnings.push('发布状态：'+previousPublication+' → '+publication+'。重新构建部署后生效，原链接可能失效。');
    if (publication !== 'published') warnings.push('草稿和归档保留在站点源码中；构建不生成文章页面，但 Git 与 public 图片仍可能公开。私人内容请放在私人收件箱。');
    // Existing custom YAML fields are preserved, not silently discarded.
    const managed=new Set(['title','description','tags','publication','url',...({
      knowledge:['order','updated','created','draft'],blog:['date','updated','category','draft'],info:['added','category','published'],
    })[kind]]);
    const custom=Object.fromEntries(Object.entries(previousData).filter(([key])=>!managed.has(key)));
    if(Object.keys(custom).length) {
      data={...custom,...data};
      warnings.push('保留现有自定义 Frontmatter：'+Object.keys(custom).join('、')+'。请审核其公开范围。');
    }
  }
  // Optional creation/revision dates are distinct from the main date. An
  // existing creation date is retained if a revision leaves the field blank.
  if (kind === 'knowledge' || kind === 'blog') {
    const field = kind === 'knowledge' ? 'created' : 'updated';
    const previous = old ? parseImport(old.data.toString('utf8')).dates : {};
    const secondary = input.secondaryDate || previous[field];
    if (secondary) {
      const validated = date(secondary);
      if (kind === 'knowledge' ? validated > selectedDate : validated < selectedDate) throw new Error(kind === 'knowledge' ? '创建日期不能晚于更新日期。' : '修订日期不能早于发表日期。');
      data[field] = validated;
    }
    if (kind === 'blog' && previous.date && previous.date !== selectedDate) warnings.push('正在修改原文章发表日期（' + previous.date + '），请确认是否需要调整归档时间。');
  }
  if (kind === 'info' && old) {
    const previous = parseImport(old.data.toString('utf8')).dates.added;
    if (previous && previous !== selectedDate) warnings.push('正在修改原资源收录日期（' + previous + '），请确认。');
  }
  if (kind === 'private' && input.dateHints && typeof input.dateHints === 'object') {
    for (const key of ['created','updated','date','added']) {
      if (input.dateHints[key]) data[key] = date(input.dateHints[key]);
    }
  }
  if (JSON.stringify(input.tags ?? []) !== JSON.stringify(selectedTags)) warnings.push('已统一标签拼写并去除重复项：' + selectedTags.join('、') + '。请确认。');
  const markdown = matter.stringify(content ? '\n' + content.trim() + '\n' : '', data);
  return { kind, relative, markdown, assets, warnings, publication, previousDigest: old?.digest ?? null };
}

// Only ordinary article paths are editable here. Topic indexes, templates,
// legacy docs, symlinks, private notes and arbitrary paths are never accepted.
function articleDescriptor(relative, topicSet) {
  if(typeof relative !== 'string') throw new Error('文章路径不合法。');
  safePath(relative);
  for(const [kind,base] of Object.entries(siteFolders)){
    if(!relative.startsWith(base+'/') || !relative.endsWith('.md'))continue;
    const suffix=relative.slice(base.length+1,-3), parts=suffix.split('/'), slug=parts.at(-1);
    if(!slugPattern.test(slug) || reserved.has(slug))break;
    if(kind!=='knowledge' && parts.length===1)return {kind,relative,slug,topic:''};
    if(kind==='knowledge' && parts.length>1){
      const topic='topics/'+parts.slice(0,-1).join('/');
      const topics=topicSet??new Set(catalog().topics.map(item=>item.path));
      if(topics.has(topic))return {kind,relative,slug,topic};
    }
  }
  throw new Error('只能管理站点中的普通文章，不能管理主题索引、模板或任意文件。');
}
function articleDetails(descriptor, record) {
  if(!record)throw new Error('文章不存在，请刷新列表。');
  const raw=record.data.toString('utf8'), note=parseImport(raw,descriptor.slug+'.md');
  const {data}=readNote(raw);
  return {...note,...descriptor,publication:publicationOf(descriptor.kind,data),digest:record.digest};
}
export function listArticles() {
  const topics=new Map(catalog().topics.map(item=>[item.path,item.label]));
  const topicSet=new Set(topics.keys());
  const entries=[];let skipped=0;
  const dirs=[siteFolders.blog,siteFolders.info,...[...topics.keys()].map(topic=>'apps/knowledge/'+topic)];
  for(const dir of dirs){
    for(const file of readdirSync(safePath(dir),{withFileTypes:true})){
      if(!file.isFile() || !file.name.endsWith('.md') || reserved.has(file.name.slice(0,-3)))continue;
      try{
        const d=articleDescriptor(dir+'/'+file.name,topicSet);
        const details=articleDetails(d,existing(d.relative));
        const {kind,relative,slug,topic,title,description,tags,dates,category,publication,digest}=details;
        entries.push({kind,path:relative,slug,topic,category:kind==='knowledge'?topics.get(topic):category,title,description,tags,publication,date:dates.updated||dates.date||dates.added||dates.created||'',digest});
      }catch{skipped++;}
    }
  }
  entries.sort((a,b)=>b.date.localeCompare(a.date)||a.title.localeCompare(b.title,'zh-CN')||a.path.localeCompare(b.path));
  return {entries,skipped};
}
export function getArticle(relative) {
  const descriptor=articleDescriptor(relative);
  return articleDetails(descriptor,existing(relative));
}
const versionFolder=relative=>'private-inbox/article-versions/'+relative;
const versionId=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
export function listArticleVersions(relative) {
  const descriptor=articleDescriptor(relative);
  if(!existing(relative))throw new Error('文章不存在，请刷新列表。');
  const dir=safePath(versionFolder(relative));
  if(!existsSync(dir))return {versions:[],skipped:0};
  const versions=[];let skipped=0;
  for(const entry of readdirSync(dir,{withFileTypes:true})){
    const id=entry.name.slice(0,-3);
    if(!entry.isFile()||!entry.name.endsWith('.md')||!versionId.test(id))continue;
    try{
      const path=versionFolder(relative)+'/'+entry.name;
      const record=existing(path),details=articleDetails(descriptor,record);
      versions.push({id,title:details.title,publication:details.publication,savedAt:lstatSync(safePath(path)).mtime.toISOString(),size:record.data.length});
    }catch{skipped++;}
  }
  versions.sort((a,b)=>b.savedAt.localeCompare(a.savedAt)||a.id.localeCompare(b.id));
  return {versions,skipped};
}
export function prepareArticleRestore(relative,id,digest) {
  const descriptor=articleDescriptor(relative);
  const current=existing(relative);
  if(!current||current.digest!==digest)throw new Error('当前文章已变化，请刷新列表并重新载入版本。');
  if(typeof id!=='string'||!versionId.test(id))throw new Error('历史版本编号不合法。');
  const snapshot=existing(versionFolder(relative)+'/'+id+'.md');
  if(!snapshot)throw new Error('历史版本不存在。');
  const details=articleDetails(descriptor,snapshot);
  const warnings=['将完整恢复所选历史 Markdown（包括原发布状态、日期及自定义字段），当前版本会另存为新的私人历史版本。请核对内容、图片引用及公开范围。','仅恢复 Markdown，历史图片、其他文件和线上部署不会恢复；如旧图片已经删除，需要手动补齐。'];
  if(details.publication!=='published')warnings.push('恢复为非发布状态：源码与 public 图片仍不属于私人存储。');
  return {kind:descriptor.kind,relative,publication:details.publication,markdown:snapshot.data.toString('utf8'),assets:[],warnings,previousDigest:current.digest,restore:true};
}

// Read-only review of generated/managed media. No private folders, home
// wallpaper files, old-site assets, external services or automatic deletion.
export async function auditMedia() {
  const entries = [];
  const missing = [];
  const byHash = new Map();
  function walk(dir, visit) {
    const absolute=safePath(dir);
    if(!existsSync(absolute))return;
    for(const entry of readdirSync(absolute,{withFileTypes:true})){
      if(entry.name.startsWith('.'))continue;
      const relative=dir+'/'+entry.name;
      if(entry.isDirectory())walk(relative,visit);
      else if(entry.isFile())visit(relative);
    }
  }
  for(const [site,contentDir] of [['knowledge','topics'],['blog','src/content/posts']]){
    const root='apps/'+site+'/public';
    const references=new Map();
    walk('apps/'+site+'/'+contentDir,relative=>{
      if(!relative.endsWith('.md'))return;
      const raw=readFileSync(safePath(relative),'utf8');
      // Conservative raw-text detection includes draft and code examples. It
      // must never be treated as proof that a file can be deleted.
      const urls=new Set(raw.match(/\/media\/[A-Za-z0-9_./%\-]+\.(?:webp|png|jpe?g|gif)(?![A-Za-z0-9])/gi)||[]);
      for(const url of urls){if(!references.has(url))references.set(url,new Set());references.get(url).add(relative);}
    });
    const paths=[];
    walk(root+'/media',relative=>{if(isImageExtension(relative))paths.push(relative);});
    const urls=new Set();
    for(const relative of paths){
      const absolute=safePath(relative);
      const url=relative.slice(root.length);
      const size=lstatSync(absolute).size;
      const h=createHash('sha256');
      for await(const chunk of createReadStream(absolute))h.update(chunk);
      const digest=h.digest('hex');
      urls.add(url);
      const refs=[...(references.get(url)||[])];
      const item={site,path:relative,url,size,referenceCount:refs.length,references:refs,sha256:digest};
      entries.push(item);
      if(!byHash.has(digest))byHash.set(digest,[]);
      byHash.get(digest).push(item);
    }
    for(const [url,refs] of references){if(!urls.has(url))missing.push({site,url,references:[...refs]});}
  }
  for(const item of entries){item.duplicateCount=byHash.get(item.sha256).length;delete item.sha256;}
  entries.sort((a,b)=>b.size-a.size||a.path.localeCompare(b.path));
  return { entries, missing, totalBytes:entries.reduce((n,item)=>n+item.size,0), duplicateFiles:entries.filter(item=>item.duplicateCount>1).length, undetected:entries.filter(item=>!item.referenceCount).length };
}

export function commit(plan, allowReplace = false) {
  const old = existing(plan.relative);
  if ((old?.digest ?? null) !== plan.previousDigest) throw new Error('目标文件在预览后发生变化，请重新生成预览。');
  if (old && !allowReplace) throw new Error('需要单独确认覆盖现有文档。');
  const target = safePath(plan.relative);
  const created = [];
  let backup = null;
  let temp = null;
  try {
    for (const asset of plan.assets) {
      const previous = existing(asset.relative);
      if (previous) {
        if (!previous.data.equals(asset.bytes)) throw new Error('图片目标已存在且内容不同：' + asset.relative);
        continue;
      }
      const file = safePath(asset.relative);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, asset.bytes, { flag: 'wx' });
      created.push(file);
    }
    mkdirSync(dirname(target), { recursive: true });
    if (old) {
      const backupRelative = ['knowledge','blog','info'].includes(plan.kind)
        ? versionFolder(articleDescriptor(plan.relative).relative)+'/'+randomUUID()+'.md'
        : 'private-inbox/publication-backups/' + randomUUID() + '-' + basename(plan.relative);
      const file = safePath(backupRelative);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, old.data, { flag: 'wx' });
      backup = backupRelative;
      temp = target + '.publisher-' + randomUUID() + '.tmp';
      writeFileSync(temp, plan.markdown, { flag: 'wx' });
      renameSync(temp, target);
      temp = null;
    } else {
      writeFileSync(target, plan.markdown, { flag: 'wx' });
    }
    return { path: plan.relative, backup, digest: hash(Buffer.from(plan.markdown,'utf8')), images: plan.assets.map(a => a.relative) };
  } catch (error) {
    if (temp) try { unlinkSync(temp); } catch {}
    for (const file of created) try { unlinkSync(file); } catch {}
    throw error;
  }
}
