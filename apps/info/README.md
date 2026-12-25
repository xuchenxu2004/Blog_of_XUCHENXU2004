# XUCHENXU2004 信息库

采用私人收集、公开精选的模式。公开资源使用 `src/content/resources/*.md`，包含 title、description、url、category、tags、added 与 published。仅 `published: true` 且 `publication` 缺省或为 `published` 的条目进入公开页面。发布台为新资源默认设置草稿；可在「文章管理」中重新编辑及归档。GitHub、arXiv、VitePress 是初始示例资源。

固定类别由 `src/categories.json` 维护，数组顺序就是筛选选项顺序。已公开资源使用的其他类别也会加入筛选；在发布台可直接新增类别。详见根目录的 [内容分类与命名规范](../../CONTENT-TAXONOMY.md)。

本地私人收件箱位于项目根目录的 `private-inbox/`，不会进入 Git 或本应用构建。复制根目录 `templates/inbox-entry.md` 手动收集信息，在本人确认公开之后另建精选资源条目。请勿把私人内容放入本应用目录，published 不是访问控制。当前未实现网页端私人写入、RSS 自动采集、网络存档或账号登录。

安装：`pnpm install --frozen-lockfile`；开发：`pnpm dev`；构建：`pnpm build`；产物目录：`dist`。
交叉链接由 PUBLIC_HOME_URL、PUBLIC_KNOWLEDGE_URL、PUBLIC_INFO_URL、PUBLIC_BLOG_URL 配置。
