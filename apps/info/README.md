# XUCHENXU2004 · 信息库

采用私人收集、公开精选的模式。公开资源使用 `src/content/resources/*.md`，包含 title、description、url、category、tags、added 与 published。仅 `published: true` 且 `publication` 缺省或为 `published` 的条目进入公开页面。发布台为新资源默认设置草稿；可在「文章管理」中重新编辑及归档。GitHub、arXiv、VitePress 是初始示例资源。

固定类别由 `src/categories.json` 维护，数组顺序就是筛选选项顺序。已公开资源使用的其他类别也会加入筛选；在发布台可直接新增类别。详见根目录的 [内容分类与命名规范](../../CONTENT-TAXONOMY.md)。

本地私人收件箱位于项目根目录的 `private-inbox/`，不会进入 Git 或本应用构建。复制根目录 `templates/inbox-entry.md` 手动收集信息，在本人确认公开之后另建精选资源条目。请勿把私人内容放入本应用目录，published 不是访问控制。当前未实现网页端私人写入、RSS 自动采集、网络存档或账号登录。

安装：`pnpm install --frozen-lockfile`；开发：`pnpm dev`；构建：`pnpm build`；产物目录：`dist`。
交叉链接由 PUBLIC_HOME_URL、PUBLIC_KNOWLEDGE_URL、PUBLIC_INFO_URL、PUBLIC_BLOG_URL 配置。


## 页面与主题架构

默认采用 Minted Directory 的 Brookmint 适配配色；首页采用卡片展示，资源目录默认采用 Directory 风格紧凑列表，但全部页面统一使用 Minted 配色及深浅色模式。参照上游原主题的侧栏、资源卡片、搜索和标签交互，不引入商业目录、追踪或额外数据源依赖。上游：[Minted Directory](https://github.com/masterkram/minted-directory-astro)，许可证：`public/licenses/minted-directory.txt`。

| 路由 | 用途 |
| --- | --- |
| `/` | 首页：全局搜索、资源分类、已有内容的专题合集、最近六条资源 |
| `/resources/` | 资源目录：默认列表，支持卡片切换及分类、标签、关键词组合筛选 |
| `/resources/<id>/` | 对每条公开资源自动生成详情页：个人摘要、来源、标签、同专题相关资源 |
| `/collections/` | 专题合集总览 |
| `/collections/<id>/` | 自动匹配分类、标签的专题页 |
| `/archive/` | 按收录年月组织的公开资源归档，不含 publication: archived 的条目 |

- `src/lib/resources.ts`：统一公开条件、排序、路由、分类及专题匹配；专题配置在 `topicGroups` 中维护，可按需新增与修改。
- `src/components/ResourceCard.astro`：公共卡片，标题进入站内详情，来源链接打开原站。
- `src/styles/site.css`、`src/styles/pages.css`：公共布局及页面布局。
- `src/themes/minted.css`：统一主题配色；`src/themes/directory.css`：紧凑列表布局；`src/themes/config.ts`：主题标识。
- 本地预览：`pnpm build && pnpm preview`，默认 4176 端口。
- 旧首页 `/?tag=…`、`/?category=…`、`/?q=…` 会跳转至目录并保留筛选。旧主题预览参数不再改变整体配色。
- 资源详情只使用已公开的现有字段，不复制外部正文、不自动生成个人评价；如未来需要单独的评价字段，应与发布台一起扩展，避免编辑时丢失。

不改变资源内容目录或发布台接口。仅公开条目参与路线生成、专题、分类统计及搜索，私人收件箱不参与构建。
