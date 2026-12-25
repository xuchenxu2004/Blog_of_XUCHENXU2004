# XUCHENXU2004 · 个人站点架构

五个独立静态站（四个 Astro 应用与一个 VitePress Minecraft 专题站），同一 GitHub 仓库，独立构建与部署。GitHub 默认分支为 `site-foundation`；MC 生产分支为 `minecraft-blog`。下表为四个 Astro 应用的开发及预览端口，MC 配置见后文。

| 站点 | 技术 | 位置 | 开发端口 | 预览端口 | 构建产物 |
| --- | --- | --- | --- | --- | --- |
| 主页 | Astro + Vue | apps/home | 5173 | 4173 | apps/home/dist |
| 博客 | Astro | apps/blog | 5175 | 4175 | apps/blog/dist |
| 知识库 | Astro + Starlight | apps/knowledge | 5174 | 4174 | apps/knowledge/dist（独立构建）；.vitepress/dist（现有部署兼容） |
| 信息库 | Astro | apps/info | 5176 | 4176 | apps/info/dist |

## 内容流

1. 私人信息收件箱 `private-inbox/`：使用 `templates/inbox-entry.md` 手动新建记录，本机暂存，位于所有站点源码之外，且被 Git 忽略。请独立备份。
2. 信息库 `apps/info/src/content/resources/`：公开精选，必须明确设置 published:true；保留来源链接和个人摘要。
3. 知识库 `apps/knowledge/topics/`：按主题整理可长期维护的 Markdown，侧栏自动根据文件生成。
4. 博客 `apps/blog/src/content/posts/`：按发布日期组织独立文章，明确 draft:false 才发布。

Git 中的源码本身不适合存放私人信息，即使 draft:true 或 published:false。原实验文章保留在 `content-staging/`，旧站 `docs/` 的本地整理变更不纳入新分支提交；远程原站与部署工作流保留不变。不要将 private-inbox 或 content-staging 强制提交。

## 运行

四个应用均有独立 package.json 与锁文件。在 apps/home、apps/blog、apps/knowledge、apps/info 中分别运行 pnpm install --frozen-lockfile（知识库也可从根目录执行 pnpm knowledge:install）。根目录依赖保留供旧实验站点与现有工作流使用。各站点 README 提供说明。

根目录可使用 `pnpm home:dev`、`pnpm knowledge:dev`、`pnpm blog:dev`、`pnpm info:dev`。
交叉链接统一使用构建时的环境变量（按实际部署网址配置）：

- PUBLIC_HOME_URL
- PUBLIC_BLOG_URL
- PUBLIC_KNOWLEDGE_URL
- PUBLIC_INFO_URL

未配置的对外链接不猜测正式域名。四个本地预览的环境变量示例：

```sh
export PUBLIC_HOME_URL=http://127.0.0.1:4173
export PUBLIC_KNOWLEDGE_URL=http://127.0.0.1:4174
export PUBLIC_BLOG_URL=http://127.0.0.1:4175
export PUBLIC_INFO_URL=http://127.0.0.1:4176
pnpm home:build
pnpm knowledge:build
pnpm blog:build
pnpm info:build
```

分别在四个终端执行对应的 `:preview` 命令。生产部署必须改成正式网站地址，不能保留 127.0.0.1。

## 生产部署

四个站点使用 Cloudflare Pages 的独立项目，共用 GitHub 仓库 `xuchenxu2004/MyPersonalBlog`。目前四个项目均以 `site-foundation` 为生产分支、启用自动部署；首次生产提交为 `46953c4`。旧 `main` 及既有 `mypersonalblog` 项目继续保留。

| 站点 | 项目名 | 正式域名 | Pages 地址 | 构建根目录 | 构建命令 | 输出目录（相对根目录） |
| --- | --- | --- | --- | --- | --- | --- |
| 主页 | xu-home | xuchenxu2004.com | xu-home.pages.dev | apps/home | pnpm build | dist |
| 博客 | xu-blog | blog.xuchenxu2004.com | xu-blog-38d.pages.dev | apps/blog | pnpm build | dist |
| 知识库 | xu-knowledge | lib.xuchenxu2004.com | xu-knowledge.pages.dev | 仓库根目录 | pnpm knowledge:build | apps/knowledge/.vitepress/dist |
| 信息库 | xu-info | info.xuchenxu2004.com | xu-info.pages.dev | apps/info | pnpm build | dist |

知识库迁移目标为 Astro + Starlight，沿用根命令 `pnpm knowledge:build` 和兼容输出目录，以免修改现有 Cloudflare 生产构建配置。源 Markdown 仍在 `apps/knowledge/topics/`，构建时生成仅含公开文档的 Starlight 内容集合。迁移分支须通过 Cloudflare 预览验证后再切换生产。

四个项目均固定已经验证的构建版本 `NODE_VERSION=24.13.0` 和 `PNPM_VERSION=10.11.0`。已用 `pages.dev` 地址验证构建和交叉链接，随后四个项目的生产环境均使用以下正式地址并重新部署成功：

```ini
PUBLIC_HOME_URL=https://xuchenxu2004.com
PUBLIC_BLOG_URL=https://blog.xuchenxu2004.com
PUBLIC_KNOWLEDGE_URL=https://lib.xuchenxu2004.com
PUBLIC_INFO_URL=https://info.xuchenxu2004.com
```

### DNS 和域名（2026-12-22 实际配置）

| DNS 名称 | 类型 | 目标 | 代理 | TTL |
| --- | --- | --- | --- | --- |
| @ | CNAME | xu-home.pages.dev | 已代理 | 自动 |
| www | CNAME | xu-home.pages.dev | 已代理 | 自动 |
| blog | CNAME | xu-blog-38d.pages.dev | 已代理 | 自动 |
| lib | CNAME | xu-knowledge.pages.dev | 已代理 | 自动 |
| info | CNAME | xu-info.pages.dev | 已代理 | 自动 |

四个正式站点已通过 HTTPS 访问及跨站导航验证。`www` 原先关联于旧 `mypersonalblog` 项目，现已解除该域名关联并重新绑定 `xu-home`；DNS 已核对，控制台显示活动且 SSL 已启用，但后续浏览器验收已确认 `www` 显示新版主页。`www` 目前是主页别名而非强制重定向，避免历史根域到 `www` 的永久跳转缓存造成循环。

旧站项目 `mypersonalblog`（`mypersonalblog-3kn.pages.dev`）与 `main` 保留。切换前两条原始 DNS 记录如下，供必要时经确认回退：

| DNS 名称 | 类型 | 原目标 | 原代理 | 原 TTL |
| --- | --- | --- | --- | --- |
| @ | CNAME | www.xuchenxu2004.com | 仅 DNS | 自动 |
| www | CNAME | xuchenxu2004.github.io | 仅 DNS | 自动 |

回退前应解除相应新 Pages 自定义域关联，再恢复原解析；不应直接删除新旧项目。博客、知识库、信息库可独立保留。无需转移域名注册商，也不部署本地内容发布台。

Cloudflare 参考：[Monorepos](https://developers.cloudflare.com/pages/configuration/monorepos/)、[Build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)、[Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)。

## 本地内容发布台

首次使用运行 `pnpm content:install`，然后 `pnpm content:studio` 启动本机工作台（http://127.0.0.1:4180/）。可从 Obsidian 手动选择 Markdown、调整元信息、选择明确的内容去向、审核将保存的文件，再写入各站点或私人收件箱。不会扫描 Obsidian 库，也不会自动推送 GitHub。各站构建可在写入后独立验证。详见 [发布台使用说明](tools/publisher/README.md)。

Obsidian 日常写作与信息管理参见 [工作流手册](OBSIDIAN-WORKFLOW.md)；可复制的模板位于 `templates/obsidian/`。收件箱支持状态、检索、载入整理、重复 URL 提醒和写入公开副本后独立标为已整理。

基础内容分类、命名规范和增改方法见 [内容分类与命名规范](CONTENT-TAXONOMY.md)。知识库由真实主题目录生成导航；博客与信息库分别读取各自 `src/categories.json` 作为固定分类候选，同时保留已使用的自定义分类。

公开博客与知识库图片由本地发布台生成 WebP 副本，放在各自的 `public/media/` 目录；原件与未公开附件仍由私人存储管理。维护方式参见 [图片与附件工作流](MEDIA-WORKFLOW.md)。

统一文章状态通过 `publication` 管理，保持兼容的博客 `draft`、信息库 `published` 字段；知识库实际排除草稿/归档路由。发布台支持重新编辑、历史快照及审核恢复，参见 [文章生命周期与版本管理](ARTICLE-LIFECYCLE.md)。

## 2026-12-25：MC 专题站及 GitHub 分支更新

本节更新并替代前文有关旧 VitePress 站点和 `main` 生产部署的描述。原 `mypersonalblog` Pages 项目现作为 Minecraft 专题站，正式域名 `https://mc.xuchenxu2004.com` 已验证活动且 HTTPS 首页、攻略及旧站归档可访问。生产分支为 `minecraft-blog`，首次生产提交 `29e9f16`。四个 Astro 站点仍使用 `site-foundation`。

| 项目 | 配置 |
| --- | --- |
| Pages 地址 | `mypersonalblog-3kn.pages.dev` |
| DNS | `mc` CNAME → `mypersonalblog-3kn.pages.dev`，TTL 自动 |
| 构建 | 仓库根目录执行 `pnpm run docs:build` |
| 输出 | `docs/.vitepress/dist` |
| MC 工作区 | `~/MyMinecraftBlog`（Git worktree） |
| 攻略与归档 | `docs/mc/`；旧文章 `/archive/`，保留原始链接及附件 |

| GitHub 分支 | 用途 |
| --- | --- |
| `site-foundation` | GitHub 默认分支、个人站点四个 Astro 应用生产分支与本地工作台 |
| `minecraft-blog` | MC 专题站生产分支 |
| `main` | 旧站历史快照；不再是默认分支或 Cloudflare 生产分支 |
| `archive/homepage-20261222` | 原 `homepage` 分支重命名归档，保留独立提交 |

知识库迁移分支 `knowledge-starlight-20261222` 的提交 `a378fb4` 已包含于 `site-foundation`，远程冗余分支已清理。原 `main` 未修改。MC 最初使用 Node 20、pnpm 8；后续已升级至下节记录的统一工具链。

### 2026-12-25 默认分支切换

GitHub 仓库默认分支已由 `main` 切换到 `site-foundation`，保留全部四个远程分支。新克隆和默认 Pull Request 目标使用 `site-foundation`；MC 相关变更须明确以 `minecraft-blog` 为目标。Cloudflare Pages 的生产分支、域名及构建目录不因默认分支切换而调整。历史分支不合并、不删除、不作为日常开发目标。原 `.github/workflows/deploy.yml` 的 GitHub Pages 旧版工作流保留在历史 `main` 分支；两个生产分支改用各自的 `ci.yml`，与 Cloudflare 生产部署相互独立。

现有本地克隆可执行 `git remote set-head origin site-foundation` 更新远程默认引用；无需切换或合并已有工作区，也不应提交未审核的其他改动。

### 2026-12-25 构建维护补充

MC 的 Cloudflare 预览与生产环境配置均已升级为 `NODE_VERSION=24.13.0`、`PNPM_VERSION=10.11.0`。pnpm 锁文件 `lockfileVersion: 9.0` 已通过冻结安装检查；原主分支的独立预览构建在新工具链下成功。正式分支 `0c4f5c0` 已使用新配置完成生产部署及正式站点验收。

MC 栏目页统一将 Markdown 标题放在组件脚本之前，避免主题自动重复生成标题。本地构建已检查归档及五个栏目各只有一个 H1。

### 个人主页 Astro Theme Pure（2026-12-25）

个人主页默认使用 `apps/home/src/themes/pure/`，保留旧摄影风格作为 `PUBLIC_HOME_THEME=legacy` 配置选项。新的公共外壳统一使用 XUCHENXU2004 品牌，包含中英双语、吸顶导航、跟随系统/深色/浅色切换与原版 Satoshi 字体。主页和关于页仍然独立于博客、知识库、信息库，不改动已有域名和路由。

- 首页最近文章、Pagefind 全文索引以及 RSS 共用博客公开文章筛选条件，在构建时从同仓库读取；草稿和归档内容不进入输出。搜索  `/search/`、`/en/search/` 的结果链接直接指向博客独立域名。
- RSS 订阅源 `/rss.xml`，浏览器可通过 `/rss/` 查看兼容预览。字体由官方 Fontshare 接口在构建时下载并自托管，下载失败时通过官方样式表回退。
- Cloudflare Pages 项目仍为 `xu-home`，使用 `site-foundation`、根目录 `apps/home`、`pnpm build` 与 `dist` 输出目录。博客内容更新后需重新构建主页以同步搜索和订阅。
- 源码对照与交互验收依据见 [Pure 主题审核记录](apps/home/PURE-AUDIT.md)。独立站点内容、工作台未审改动与 MC 专题分支保持原样。

## 长期维护规范

- `site-foundation` 的生产站点由 Cloudflare Pages 独立构建；GitHub Actions `ci.yml` 仅做构建和测试，不负责发布。旧 GitHub Pages 工作流在历史 `main` 中保留。
- `minecraft-blog` 独立构建；日常提交不能混入个人站点工作区的 `docs/` 实验副本。历史源文件和 `apps/home-vite-prototype/` 暂作为只读兼容资料保留，待独立备份核对并完成正在开发的改动后再决定迁移；不作为生产入口。
- 使用 pnpm 与独立锁文件；历史 npm 锁文件由 `main` 保留。根目录依赖仍用于 VitePress 历史预览和发布台，暂不拆除。
- Cloudflare 五个项目已启用精确构建监视路径与自定义预览分支。生产自动部署保持启用，配置如下。
- 私人收件箱、内容暂存区、生成缓存不提交。大改动先创建短期功能分支，通过测试、预览、审查后合并。日常内容按站点分别提交。

### 构建范围（Cloudflare Pages 已配置）

| 项目 | 包含路径 | 预览分支 |
| --- | --- | --- |
| xu-home | `apps/home/*`、`apps/blog/src/content/*` | 所有非生产分支，排除 `minecraft-blog`、`main`、`archive/*`、`mc/*` |
| xu-blog | `apps/blog/*` | 同上 |
| xu-knowledge | `apps/knowledge/*`、`package.json`、`pnpm-lock.yaml` | 同上 |
| xu-info | `apps/info/*` | 同上 |
| mypersonalblog | `docs/*`、`package.json`、`pnpm-lock.yaml`、`tsconfig.json`、`modules.d.ts` | 仅 `mc/*` |

主页同时依赖博客文章内容，用于搜索、RSS 与近期文章；改变博客内容会触发主页构建。站点配置、主题与内容须位于对应监视目录。仅修改文档或 CI 时，通常无需触发生产构建。功能分支建议使用 `feature/…`（个人站点）或 `mc/…`（MC）。
