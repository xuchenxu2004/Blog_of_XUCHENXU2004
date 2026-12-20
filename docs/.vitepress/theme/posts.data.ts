import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { createContentLoader } from 'vitepress'

const docsDir = fileURLToPath(new URL('../../', import.meta.url))

// 原文没有 description 时，使用按正文整理的导读，避免截取代码或图表源码。
const summaries: Record<string, string> = {
  '写作排版[转载]': '中文和英文之间要不要空格？从正误示例看混排、标点和专有名词的写法。',
  '毕业论文开题报告': '核对开题报告的填写要求和参考文献，再看从文献调研到答辩的时间安排。',
  '文件整理': '照片、网课截屏和临时文件越存越多，怎样分类才方便找？哪些资料需要备份？',
  '由此开始': '从朋友分享的个人网站说起，聊聊我为什么选择用 VitePress 搭建博客。',
  '神经网络基础知识': '跟着推理流程图，看输入数据如何经过神经网络得到预测结果。',
  'HTML': '从常见文本标签开始，用代码示例练习插入图片、设置链接和编写表单。',
  'CSS': '以文字颜色和字号为例，对比行内样式、内部样式表和外部样式表的写法。',
  'Vue': '认识 Vue 的用途，了解它的声明式、组件化编程方式。',
  '前端学习路径': '从 HTML、CSS 到浏览器编程、包管理和前端框架，一张图串起学习顺序。',
  '静态网页生成器': '看看文章怎样变成静态网页，再比较 Hugo、Hexo 和 VitePress 的适用场景。',
  'VitePress 目录规划': '对照博客和知识库的目录示例，安排文章、主题配置和图片的位置。',
  'Markdown进阶': '在 VitePress 中为文章添加提示框、折叠内容、代码高亮和可切换的代码组。',
  'Markdown入门': '用示例速查标题、链接、图片、表格和任务列表等常用写法。'
}

function git(...args: string[]) {
  const result = spawnSync('git', args, { cwd: docsDir, encoding: 'utf8' })
  return result.status === 0 ? result.stdout.trim() : ''
}

const stripOrder = (name: string) => name.replace(/^\d+\.\s*/, '')

const loader = createContentLoader('[0-9]*.*/**/*.md', {
  includeSrc: true,
  transform(pages) {
    // 与文章页一致，取最后一次 Git 提交的作者时间。历史不完整时不猜测日期。
    const hasHistory = git('rev-parse', '--is-shallow-repository') === 'false'
    const posts = pages.flatMap(({ url, src, frontmatter }) => {
      if (!src || frontmatter.draft || url.endsWith('/')) return []
      const path = url.slice(1).replace(/\.html$/, '') + '.md'
      const parts = path.split('/')
      const category = stripOrder(parts[0])
      const name = stripOrder(parts[parts.length - 1].slice(0, -3))
      const body = src.replace(/<!--[\s\S]*?-->/g, '').replace(/^---\r?\n[\s\S]*?\n---\s*/, '')
      if ((parts.length === 2 && name === category) || !body.replace(/^#+ .+$/gm, '').trim()) return []

      const title = frontmatter.title || body.match(/^# (.+)$/m)?.[1].trim() || name
      const updated = hasHistory ? git('--literal-pathspecs', 'log', '-1', '--format=%aI', '--', path) : ''
      return [{
        url, category, updated,
        title: name === 'Markdown进阶' ? 'Markdown 进阶' : title,
        summary: frontmatter.description || summaries[name] || ''
      }]
    })
    const categories = [...new Set(posts.map(post => post.category))]
    posts.sort((a, b) => (Date.parse(b.updated) || 0) - (Date.parse(a.updated) || 0))
    return { posts, categories }
  }
})

export default loader
export declare const data: Awaited<ReturnType<typeof loader.load>>
