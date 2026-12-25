# XUCHENXU2004 博客

Astro 静态博客，与主页、知识库和信息库独立构建。
文章放在 `src/content/posts/` 中，参考 `template.md`，使用标题、摘要、日期、分类、标签、draft 元数据。只有 `draft: false` 且 `publication` 缺省或为 `published` 的文章在列表、归档、文章路由中发布。发布台为新文章默认设置草稿状态；已有文章通过「文章管理」编辑与归档。私人草稿应放在本地忽略目录，不能仅依靠 draft 字段保证 Git 隐私。初始可见文章是建站示例，可修改或移除。

固定分类由 `src/categories.json` 维护，数组顺序就是筛选选项顺序。可通过发布台直接输入自定义分类；已公开文章中使用的分类也会加入筛选，无须改变文章文件路径。详见根目录的 [内容分类与命名规范](../../CONTENT-TAXONOMY.md)。

安装：`pnpm install --frozen-lockfile`；开发：`pnpm dev`；构建：`pnpm build`；产物目录：`dist`。
交叉链接由 PUBLIC_HOME_URL、PUBLIC_KNOWLEDGE_URL、PUBLIC_INFO_URL、PUBLIC_BLOG_URL 配置。
