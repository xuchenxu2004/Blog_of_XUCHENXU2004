# XUCHENXU2004 · 个人站点

个人主页、技术博客、知识库、信息库与 Minecraft 专题站，共用仓库、独立部署。项目始于 2026 年 1 月 29 日。

| 站点 | 网址 | 源码 | 生产分支 |
| --- | --- | --- | --- |
| 个人主页 | [xuchenxu2004.com](https://xuchenxu2004.com) | `apps/home/` | `site-foundation` |
| 技术博客 | [blog.xuchenxu2004.com](https://blog.xuchenxu2004.com) | `apps/blog/` | `site-foundation` |
| 知识库 | [lib.xuchenxu2004.com](https://lib.xuchenxu2004.com) | `apps/knowledge/` | `site-foundation` |
| 信息库 | [info.xuchenxu2004.com](https://info.xuchenxu2004.com) | `apps/info/` | `site-foundation` |
| Minecraft | [mc.xuchenxu2004.com](https://mc.xuchenxu2004.com) | `docs/` | `minecraft-blog` |

## 分支管理

- `site-foundation`：GitHub 默认分支，也是四个 Astro 应用及内容发布台的核心开发分支。
- `minecraft-blog`：独立 VitePress 专题站；攻略放在 `docs/mc/`，旧文章从 `/archive/` 访问。
- `main`：原站历史快照，仅作归档，不再作为默认分支或 Cloudflare 生产分支。
- `archive/homepage-20261222`：旧主页历史归档，不承担生产部署。

日常内容修改在对应生产分支进行，较大的功能更新建议使用短期功能分支，完成构建与预览验证后合并到对应生产分支。默认分支变更不改变 Cloudflare Pages 各项目的生产分支。

## 本地开发

个人站点工作区：`~/MyPersonalBlog`。Minecraft 工作区：`~/MyMinecraftBlog`（独立 Git worktree）。不要将两个工作区的内容混合提交。

- 个人站点：`pnpm home:dev`、`pnpm blog:dev`、`pnpm knowledge:dev`、`pnpm info:dev`。
- Minecraft：在独立 MC 工作区安装依赖后运行 `pnpm docs:dev`，发布前执行 `pnpm docs:build`。
- 本地发布台：`pnpm content:studio`（个人站点工作区）。

生产部署与目录细节参见 [站点架构](SITE-ARCHITECTURE.md)。私人文件不得提交到公开仓库。
