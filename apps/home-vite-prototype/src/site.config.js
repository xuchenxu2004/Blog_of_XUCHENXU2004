const knowledgeUrl = (import.meta.env.VITE_KNOWLEDGE_URL ||
  (import.meta.env.DEV ? 'http://localhost:5174' : 'https://www.xuchenxu2004.com')).replace(/\/+$/, '')

// 这里是主页的内容配置。新增站点或链接不用修改页面组件。
export const site = {
  name: 'XUCHENXU2004',
  subtitle: '学习、思考与生活的记录。',
  bio: '把分散的笔记整理为自己的知识库，让学习和实践有迹可循。',
  knowledgeUrl,
  links: [
    { name: 'GitHub', description: '代码与开源项目', url: 'https://github.com/xuchenxu2004', icon: 'GH' },
    { name: 'X', description: '我的社交主页', url: 'https://x.com/xuchenxu2004', icon: 'X' },
    { name: '快捷导航', description: '收藏的学习与开发资源', url: `${knowledgeUrl}/nav/`, icon: '↗' },
  ],
  knowledgeLinks: [],
}
