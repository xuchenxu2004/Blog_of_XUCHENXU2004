export type Locale = 'zh-CN' | 'en';
export type Page = 'home' | 'about' | 'search';
export function pagePath(lang: Locale, page: Page = 'home') {
  return (lang === 'en' ? '/en/' : '/') + (page === 'home' ? '' : page + '/');
}
export type ThemeMode = 'system' | 'light' | 'dark';

export const site = {
  name: 'XUCHENXU2004',
  github: 'https://github.com/xuchenxu2004',
  source: 'https://github.com/xuchenxu2004/MyPersonalBlog',
  knowledge: import.meta.env.PUBLIC_KNOWLEDGE_URL ||
    (import.meta.env.DEV ? 'http://127.0.0.1:5174' : null),
  blog: import.meta.env.PUBLIC_BLOG_URL || (import.meta.env.DEV ? 'http://127.0.0.1:5175' : null),
  info: import.meta.env.PUBLIC_INFO_URL || (import.meta.env.DEV ? 'http://127.0.0.1:5176' : null),
  // Set a public photo path here once the owner has selected an avatar.
  mc: import.meta.env.PUBLIC_MC_URL || 'https://mc.xuchenxu2004.com',
  avatar: null as string | null,
};

export const wallpapers = [
  {
    id: 'alpine-preview',
    src: '/wallpapers/preview-alpine.jpg',
    position: 'center center',
    title: { 'zh-CN': '山间公路', en: 'Mountain road' },
    note: { 'zh-CN': 'AI 示意图，待替换为我的照片', en: 'AI preview · personal photo to come' },
  },
  {
    id: 'quiet-gradient',
    src: null,
    position: 'center center',
    title: { 'zh-CN': '暮色渐变', en: 'Dusky gradient' },
    note: { 'zh-CN': '无照片背景', en: 'Photo-free background' },
  },
] as const;

export const copy = {
  'zh-CN': {
    title: `${site.name} · 个人主页`, description: `${site.name} 的个人主页。记录学习、探索技术、分享生活。`,
    nav: { about: '关于我', blog: '博客', space: '知识库', info: '信息库', projects: '个人项目', life: '生活与摄影' }, menu: '导航菜单',
    greeting: `你好，我是 ${site.name}`, greetingPrefix: '你好，我是 ', tagline: '对世界保持一点好奇。', heroIntro: '记录学习，探索技术，也热爱骑行与摄影。', helloAction: '点击头像，打个招呼', helloMessage: '嗨，很高兴见到你！', knowledge: '探索我的知识库', about: '认识我',
    scroll: '向下探索', theme: '外观', system: '跟随系统', light: '浅色', dark: '深色',
    prev: '上一张壁纸', next: '下一张壁纸', wallpaper: '壁纸', snow: '动效', snowOn: '开启雪花和鼠标动效', snowOff: '关闭雪花和鼠标动效', snowReduced: '系统已减少动态效果',
    aboutTitle: '关于我', moreAbout: '更多关于我', backHome: '返回主页', aboutSite: '关于这个网站', aboutSiteText: '我希望这里不仅是个人主页，也是一个能长期积累知识、记录实践和分享生活的空间。', interestsTitle: '我的兴趣', aboutIntro: '我喜欢把学到的知识整理成自己的体系，也喜欢记录日常生活中的新发现。', aboutHighlight: '自己的体系',
    learning: '学习与探索', learningText: '学习新知识，尝试技术和工具，让想法慢慢变成实际的作品。',
    now: '最近在做什么', nowText: '搭建自己的个人网站和知识库，从这里开始。',
    spaceTitle: '内容与资源', spaceText: '文章、主题知识与精选互联网资源。',
    knowledgeTitle: '知识库', knowledgeText: '把学习笔记、技术实践与经验按主题整理起来。', knowledgeStatus: '待部署', enterKnowledge: '进入知识库',
    blogTitle: '个人博客', blogText: '记录技术实践、生活经历与个人想法。', enterBlog: '进入博客', infoTitle: '信息库', infoText: '筛选与归档值得保留的互联网资源。', enterInfo: '浏览信息库',
    mcTitle: 'Minecraft 专题博客',
    githubText: '代码、项目与开发记录。', visitGithub: '访问 GitHub',
    projectsTitle: '个人项目', projectTitle: '个人网站', projectText: '一个可以不断生长的个人空间，包含独立主页、双语体验和知识库。', source: '查看源代码',
    lifeTitle: '生活与摄影', lifeText: '学习之外，也有骑过的路、拍下的风景和读过的书。',
    cycling: '骑行', cyclingText: '训练、路线与骑行途中遇到的风景。',
    photo: '摄影', photoText: '用照片记下喜欢的瞬间。',
    reading: '阅读', readingText: '把阅读中的想法与收获慢慢积累下来。',
    contactTitle: '联系我', contactText: '目前可以通过 GitHub 了解我的项目。', top: '返回顶部', skip: '跳到主要内容',
    language: 'Switch to English', languageLabel: 'EN',
  },
  en: {
    title: `${site.name} · Personal Home`, description: `${site.name}’s personal home. Learning, exploring technology, and sharing life.`,
    nav: { about: 'About me', blog: 'Blog', space: 'Knowledge base', info: 'Info hub', projects: 'Projects', life: 'Life & photography' }, menu: 'Navigation menu',
    greeting: `Hey, I’m ${site.name}`, greetingPrefix: 'Hey, I’m ', tagline: 'A little curious about everything.', heroIntro: 'I love learning, exploring tech, cycling, and photography.', helloAction: 'Click the avatar to say hello', helloMessage: 'Hey, nice to meet you!', knowledge: 'Explore my knowledge base', about: 'About me',
    scroll: 'Explore more', theme: 'Appearance', system: 'System', light: 'Light', dark: 'Dark',
    prev: 'Previous wallpaper', next: 'Next wallpaper', wallpaper: 'Wallpaper', snow: 'Effects', snowOn: 'Turn on snow and pointer effects', snowOff: 'Turn off snow and pointer effects', snowReduced: 'Reduced motion is enabled',
    aboutTitle: 'About me', moreAbout: 'More about me', backHome: 'Back to home', aboutSite: 'About this website', aboutSiteText: 'I want this to be more than a homepage: a lasting space for collecting knowledge, documenting experiments, and sharing everyday life.', interestsTitle: 'My interests', aboutIntro: 'I enjoy organizing what I learn into a knowledge base of my own, and keeping track of small discoveries in everyday life.', aboutHighlight: 'a knowledge base of my own',
    learning: 'Learning & exploring', learningText: 'Learning new things, trying tools and technology, and turning ideas into things I can actually use.',
    now: 'What I’m doing now', nowText: 'Building my personal website and knowledge base, starting here.',
    spaceTitle: 'Content & resources', spaceText: 'Articles, structured knowledge, and curated resources.',
    knowledgeTitle: 'Knowledge base', knowledgeText: 'Learning notes, technical experiments, and useful things organized by topic.', knowledgeStatus: 'Awaiting deployment', enterKnowledge: 'Open knowledge base',
    blogTitle: 'Personal blog', blogText: 'Technical projects, life experiences, and personal reflections.', enterBlog: 'Read the blog', infoTitle: 'Info hub', infoText: 'Curated internet resources worth keeping.', enterInfo: 'Explore resources',
    mcTitle: 'Minecraft blog',
    githubText: 'Code, projects, and development notes.', visitGithub: 'Visit GitHub',
    projectsTitle: 'Projects', projectTitle: 'Personal website', projectText: 'A personal space that can grow over time, with an independent homepage, a bilingual experience, and a knowledge base.', source: 'View source code',
    lifeTitle: 'Life & photography', lifeText: 'Beyond studying, there are roads to ride, landscapes to photograph, and books to read.',
    cycling: 'Cycling', cyclingText: 'Training, routes, and scenery discovered along the way.',
    photo: 'Photography', photoText: 'Keeping the moments I want to remember.',
    reading: 'Reading', readingText: 'Collecting thoughts and discoveries from books over time.',
    contactTitle: 'Contact', contactText: 'You can find my projects on GitHub for now.', top: 'Back to top', skip: 'Skip to main content',
    language: '切换到中文', languageLabel: '中文',
  },
} as const;

export function getInterests(lang: Locale) {
  const t = copy[lang];
  return [
    { icon: 'bike' as const, title: t.cycling, text: t.cyclingText },
    { icon: 'camera' as const, title: t.photo, text: t.photoText },
    { icon: 'book' as const, title: t.reading, text: t.readingText },
  ];
}
