# Xu. 知识库

全新 VitePress 站点；不使用原 docs 站点中的实验主题和临时文章。

在仓库根目录运行 `pnpm install --frozen-lockfile`，再运行 `pnpm knowledge:dev`。
`pnpm knowledge:build` 构建至 `apps/knowledge/.vitepress/dist`。

## 分类与内容

在 `topics/<主题>/<子主题>/` 下组织 Markdown。每个主题目录都有一个 `index.md`，维护其中的 title、description、order 即可修改分类名称、介绍和排序。其余 Markdown 文件即文档，使用 title、description、order、tags、updated 元数据。
纯附件文件夹不需要 index.md。不要将尚未确认公开的资料存放在站点源码中。

- `.vitepress/catalog.mts` 从目录生成统一目录树。
- `.vitepress/config.mts` 与主题的数据加载器共用目录树，自动生成侧栏、首页分类卡、主题文档清单、最近更新与面包屑。
- 新增文件之后重新启动开发服务器或重新构建，确保侧栏和首页同步。
- 根目录的 `templates/knowledge-note.md` 是可复制的文档模板。已迁走的旧实验文章保持原样，不自动导入。
- 使用 `templates/knowledge-topic.md` 新增分类索引。当前一级主题与扩展规则见 [内容分类与命名规范](../../CONTENT-TAXONOMY.md)。
- 用户确认后再配置正式部署及外部链接。
