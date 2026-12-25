# XUCHENXU2004 知识库

使用 Astro + Starlight 独立静态站点，原有 Markdown 目录、稳定 URL、图片与本地发布台兼容保留。旧实验文章不自动导入。

## 本地运行

从仓库根目录：

```sh
pnpm knowledge:install
pnpm knowledge:dev
pnpm knowledge:build
pnpm knowledge:preview
```

也可在 `apps/knowledge` 下使用 `pnpm install --frozen-lockfile`、`pnpm dev`、`pnpm build`、`pnpm preview`；独立构建输出 `dist/`。仓库根命令 `knowledge:build` 暂保留 Cloudflare 已配置的兼容输出位置 `.vitepress/dist/`，实际生成工具是 Astro，不需要变更生产项目的构建配置。

## 分类与内容

- `topics/<主题>/<子主题>/` 是唯一内容源；每个主题目录均包含 `index.md`，其 title、description、order 控制分类名称、介绍和排序。
- 新文章使用普通 Markdown，沿用 title、description、order、tags、created、updated、publication 元数据。`publication: draft`、`archived` 和 `draft: true` 不进入公开集合、页面、导航或搜索。私人内容必须放在站点源码之外。
- `catalog.mts` 生成统一目录树，供 Starlight 及本地发布台共同使用。
- `scripts/prepare-content.mjs` 生成 `src/content/docs/`（被 Git 忽略）；不要直接编辑或提交生成目录。构建时仅复制公开内容，并由 Starlight 渲染；首页目录卡、主题内文档列表、面包屑、日期、标签和 Pagefind 全文搜索自动生成。
- `public/media/` 存放已经审核的公开图片；建议 Markdown 使用 `/media/...` 绝对路径。文章源路径、URL、图片路径与发布台均保持兼容。
- 新增或修改源 Markdown 后重新启动开发服务器或重新构建即可同步全站导航与搜索索引。
- 使用 `templates/knowledge-note.md` 和 `templates/knowledge-topic.md` 创建文档和分类。分类索引不需插入前端组件标签。

正式站点：`https://lib.xuchenxu2004.com/`。部署记录及回退方案见 [SITE-ARCHITECTURE.md](../../SITE-ARCHITECTURE.md)。
