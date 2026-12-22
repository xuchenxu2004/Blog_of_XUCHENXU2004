# Xu. 个人站点架构

四个独立静态站，同一个仓库，独立构建与部署。正式域名已确定命名方案，尚未绑定至新站点；开发与预览端口如下。

| 站点 | 技术 | 位置 | 开发端口 | 预览端口 | 构建产物 |
| --- | --- | --- | --- | --- | --- |
| 主页 | Astro + Vue | apps/home | 5173 | 4173 | apps/home/dist |
| 博客 | Astro | apps/blog | 5175 | 4175 | apps/blog/dist |
| 知识库 | VitePress | apps/knowledge | 5174 | 4174 | apps/knowledge/.vitepress/dist |
| 信息库 | Astro | apps/info | 5176 | 4176 | apps/info/dist |

## 内容流

1. 私人信息收件箱 `private-inbox/`：使用 `templates/inbox-entry.md` 手动新建记录，本机暂存，位于所有站点源码之外，且被 Git 忽略。请独立备份。
2. 信息库 `apps/info/src/content/resources/`：公开精选，必须明确设置 published:true；保留来源链接和个人摘要。
3. 知识库 `apps/knowledge/topics/`：按主题整理可长期维护的 Markdown，侧栏自动根据文件生成。
4. 博客 `apps/blog/src/content/posts/`：按发布日期组织独立文章，明确 draft:false 才发布。

Git 中的源码本身不适合存放私人信息，即使 draft:true 或 published:false。原实验文章保留在 `content-staging/`，旧站 `docs/` 的本地整理变更不纳入新分支提交；远程原站与部署工作流保留不变。不要将 private-inbox 或 content-staging 强制提交。

## 运行

根目录 pnpm install 安装知识库依赖；分别在 apps/home、apps/blog、apps/info 中运行 pnpm install --frozen-lockfile。各站点 README 提供说明。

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

## 部署规划

四个新站点使用 Cloudflare Pages 的独立项目，共用 GitHub 仓库 `xuchenxu2004/MyPersonalBlog`。先提交新分支 `site-foundation`，四个新项目均选择它作为生产分支；旧 `main` 及既有 `mypersonalblog` 项目继续保留。新项目名为建议名称，实际可用性需在创建时确认。

| 站点 | 建议项目名 | 正式域名 | 构建根目录 | 构建命令 | 输出目录（相对根目录） |
| --- | --- | --- | --- | --- | --- |
| 主页 | xu-home | xuchenxu2004.com | apps/home | pnpm build | dist |
| 博客 | xu-blog | blog.xuchenxu2004.com | apps/blog | pnpm build | dist |
| 知识库 | xu-knowledge | lib.xuchenxu2004.com | 仓库根目录 | pnpm knowledge:build | apps/knowledge/.vitepress/dist |
| 信息库 | xu-info | info.xuchenxu2004.com | apps/info | pnpm build | dist |

四个项目均固定本地已经验证的构建版本 `NODE_VERSION=24.13.0` 和 `PNPM_VERSION=10.11.0`。首先使用实际分配的 `pages.dev` 地址及相应环境变量验证各站点及交叉链接；确认子域名绑定后，再切换为以下正式地址并重新部署：

```ini
PUBLIC_HOME_URL=https://xuchenxu2004.com
PUBLIC_BLOG_URL=https://blog.xuchenxu2004.com
PUBLIC_KNOWLEDGE_URL=https://lib.xuchenxu2004.com
PUBLIC_INFO_URL=https://info.xuchenxu2004.com
```

2026-12-22 仅读取 Cloudflare 控制台：域名已激活并由 Cloudflare 管理；截至该次检查，DNS 只有现有根域和 www 的 CNAME，www 指向旧 GitHub Pages，根域指向 www。既有 `mypersonalblog` Pages 项目连接同一仓库，以 main 为生产分支。新项目与新子域名尚未创建；测试通过后先绑定 blog、lib、info，最后再经确认切换根域和 www，并保留原解析记录备份以便回退。不需转移域名注册商，也不部署本地内容发布台。

Cloudflare 参考：[Monorepos](https://developers.cloudflare.com/pages/configuration/monorepos/)、[Build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)、[Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)。

## 本地内容发布台

首次使用运行 `pnpm content:install`，然后 `pnpm content:studio` 启动本机工作台（http://127.0.0.1:4180/）。可从 Obsidian 手动选择 Markdown、调整元信息、选择明确的内容去向、审核将保存的文件，再写入各站点或私人收件箱。不会扫描 Obsidian 库，也不会自动推送 GitHub。各站构建可在写入后独立验证。详见 [发布台使用说明](tools/publisher/README.md)。

Obsidian 日常写作与信息管理参见 [工作流手册](OBSIDIAN-WORKFLOW.md)；可复制的模板位于 `templates/obsidian/`。收件箱支持状态、检索、载入整理、重复 URL 提醒和写入公开副本后独立标为已整理。

基础内容分类、命名规范和增改方法见 [内容分类与命名规范](CONTENT-TAXONOMY.md)。知识库由真实主题目录生成导航；博客与信息库分别读取各自 `src/categories.json` 作为固定分类候选，同时保留已使用的自定义分类。

公开博客与知识库图片由本地发布台生成 WebP 副本，放在各自的 `public/media/` 目录；原件与未公开附件仍由私人存储管理。维护方式参见 [图片与附件工作流](MEDIA-WORKFLOW.md)。

统一文章状态通过 `publication` 管理，保持兼容的博客 `draft`、信息库 `published` 字段；知识库实际排除草稿/归档路由。发布台支持重新编辑、历史快照及审核恢复，参见 [文章生命周期与版本管理](ARTICLE-LIFECYCLE.md)。
