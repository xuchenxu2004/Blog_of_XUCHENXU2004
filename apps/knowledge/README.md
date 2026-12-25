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

## 知识库总览

知识库具有独立首页与统一顶部导航，通过现有目录树与 Markdown 元数据自动生成：

| 路径 | 功能 |
| --- | --- |
| `/` | 知识首页：全文搜索入口、知识统计、分类与最近更新 |
| `/posts/` | 全部文档：一级／子主题、标签、多关键词筛选，排序、紧凑视图与分页 |
| `/categories/` | 分类搜索、仅有文档的主题筛选、可折叠子目录 |
| `/topics/…` | 原有主题、子主题与知识文档；稳定 URL 不变 |
| `/archives/` | 按更新日期分年、月归档，可按年份筛选或跳转月份；缺少更新日期时使用创建日期 |
| `/tags/` | 跨主题标签索引、独立标签详情页；旧查询链接继续可用 |
| `/search/` | Pagefind 全文检索，可按主题及标签筛选并跳转到正文小节 |
| `/reading/` | 本机文章收藏、最近阅读与继续阅读（不跨设备同步） |
| `/about/` | 知识库定位、维护指南与其他个人站点 |

文档筛选条件保存在 URL 中；无 JavaScript 时仍可浏览全部文档与主题。文章页支持面包屑、日期、标签、目录与可保存的阅读偏好（字号、字体、浅色背景、段落间距、表格模式、正文宽度、桌面侧栏和专注阅读），可随时恢复默认。文章工具支持收藏、复制链接、浏览器打印/PDF、图片放大、阅读进度和相关文档推荐。顶部搜索保留 Starlight 原生快捷搜索。新建/编辑文档请继续使用本机内容发布台，而非公开站点。

筛选、分页、阅读设置及本机阅读记录测试：在仓库根目录执行 `node --test apps/knowledge/tests/*.test.mjs`。构建后执行 `pnpm --dir apps/knowledge test`，同时检查公开内容路由、标签、图片、站内链接、搜索索引及页面主标题；GitHub Actions 自动执行该测试。

## 主题管理

默认视觉主题为 **Starlight Nova 0.12.3**，以原版插件提供的页面布局、搜索、明暗模式及 Markdown 排版为基础，同时通过共享知识库顶部导航和阅读设置提供统一操作入口。独立首页、文档筛选、分类、归档、标签、全文搜索、关于及文章阅读设置由共享组件实现；新旧主题共享同一份 Markdown、媒体、内容目录与发布台。

- `src/themes/index.mjs`：主题选择、插件与适配组件；默认 `nova`。
- `src/themes/nova.css`：Nova 知识库专用样式变量；Nova 原生布局和配色由上游插件提供。
- `src/themes/classic.css`：原青绿色 Starlight 主题样式，作为备用主题。
- `src/styles/knowledge.css`：跨主题通用的文档目录、筛选器与列表样式。

在仓库根目录运行 `pnpm knowledge:dev` 使用默认主题，或 `KNOWLEDGE_THEME=classic pnpm knowledge:dev` 预览原主题。两套主题使用相同的内容目录和 URL。生产部署未设置 `KNOWLEDGE_THEME` 时使用 Nova；将该环境变量设置为 `classic` 并重新构建即可回退。

验证已构建的完整站点（包括全文搜索）时，先执行 `pnpm --dir apps/knowledge build`，再执行 `pnpm --dir apps/knowledge preview`，访问 http://127.0.0.1:4174/。根目录的 `pnpm knowledge:preview` 则用于预览兼容 Cloudflare 输出目录的构建产物。
