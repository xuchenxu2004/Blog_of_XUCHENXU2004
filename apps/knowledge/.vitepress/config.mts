import { defineConfig } from 'vitepress'
import { readCatalog, sidebarFor } from './catalog.mts'

const unpublished: string[] = []
const sidebar = readCatalog(unpublished).map(sidebarFor)

const portalLinks = [
  { text: '个人主页', link: process.env.PUBLIC_HOME_URL },
  { text: '博客', link: process.env.PUBLIC_BLOG_URL },
  { text: '信息库', link: process.env.PUBLIC_INFO_URL },
].filter((item): item is { text: string; link: string } => Boolean(item.link))

export default defineConfig({
  lang: 'zh-CN',
  title: 'Xu. 知识库',
  description: '系统化整理学习笔记、技术实践与参考资料。',
  cleanUrls: true,
  srcExclude: ['README.md', ...unpublished],
  head: [['link', { rel: 'icon', href: '/favicon.svg' }]],
  themeConfig: {
    logo: '/favicon.svg',
    nav: [{ text: '主题', items: sidebar.map(item => ({ text: item.text, link: item.link })) }, { text: '标签', link: '/tags/' }, { text: '维护指南', link: '/guide/' }, ...portalLinks],
    sidebar: [...sidebar, { text: '标签索引', link: '/tags/' }, { text: '维护指南', link: '/guide/' }],
    search: { provider: 'local', options: { locales: { root: { translations: {
      button: { buttonText: '搜索知识库', buttonAriaLabel: '搜索知识库' },
      modal: { noResultsText: '未找到相关内容', resetButtonTitle: '清空搜索', footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } },
    } } } } },
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一篇', next: '下一篇' },
    skipToContentLabel: '跳到正文',
    sidebarMenuLabel: '知识目录',
    returnToTopLabel: '返回顶部',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换浅色模式',
    darkModeSwitchTitle: '切换深色模式',
    socialLinks: [{ icon: 'github', link: 'https://github.com/xuchenxu2004' }],
    footer: { copyright: '© Xu.' },
  },
  markdown: { lineNumbers: true, image: { lazyLoading: true } },
})
