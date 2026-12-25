import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import { readCatalog } from './catalog.mts';
import { remarkKnowledgeLinks } from './scripts/remark-knowledge-links.mjs';
import { resolveKnowledgeTheme } from './src/themes/index.mjs';
import { knowledgeTitle, sectionLinks } from './src/lib/navigation.mjs';

const portalLinks = [
  { label: '个人主页', link: process.env.PUBLIC_HOME_URL },
  { label: '博客', link: process.env.PUBLIC_BLOG_URL },
  { label: '信息库', link: process.env.PUBLIC_INFO_URL },
].filter(({ link }) => Boolean(link));
function sidebarFor(node) {
  const item = { label: node.title, link: node.url };
  return node.children.length ? { label: node.title, collapsed: true, items: [{ label: '目录概览', link: node.url }, ...node.children.map(sidebarFor)] } : item;
}
export default defineConfig({
  output: 'static',
  outDir: process.env.KNOWLEDGE_OUTPUT_DIR || './dist',
  site: process.env.PUBLIC_KNOWLEDGE_URL || undefined,
  trailingSlash: 'ignore',
  markdown: { processor: unified({ remarkPlugins: [remarkKnowledgeLinks] }) },
  integrations: [starlight({
    title: knowledgeTitle,
    description: '系统整理学习笔记、实践经验与跨主题知识。',
    defaultLocale: 'root',
    locales: { root: { label: '简体中文', lang: 'zh-CN' } },
    favicon: '/favicon.svg',
    head: process.env.CF_PAGES_COMMIT_SHA ? [{ tag: 'meta', attrs: { name: 'knowledge-build', content: process.env.CF_PAGES_COMMIT_SHA } }] : [],
    social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/xuchenxu2004' }],
    lastUpdated: false,
    ...resolveKnowledgeTheme(process.env.KNOWLEDGE_THEME || 'nova'),
    sidebar: [{ label: '知识首页', link: '/' }, { label: '全部文档', link: '/posts/' }, { label: '知识分类', link: '/categories/' }, ...readCatalog().map(sidebarFor), { label: '站点索引', items: [...sectionLinks.filter(item => ['/archives/', '/tags/', '/about/'].includes(item.link)), { label: '全文搜索', link: '/search/' }, { label: '我的阅读', link: '/reading/' }, { label: '维护指南', link: '/guide/' }] }, ...(portalLinks.length ? [{ label: '其他站点', items: portalLinks }] : [])],
  })],
});
