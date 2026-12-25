# XUCHENXU2004 · Minecraft 专题博客

[正式站点](https://mc.xuchenxu2004.com) · VitePress + Vue + Teek。原博客项目始于 2026 年 1 月 29 日，2026 年 12 月 25 日转为 MC 专题站。

- 生产分支：`minecraft-blog`，工作区 `~/MyMinecraftBlog`。
- `docs/mc/`：生存、模组、工业科技、IndustrialSurvival、服务器攻略。
- `docs/archive/`：旧站文章归档入口；原文章及附件路径保留。
- `docs/.vitepress/`：主题、导航及构建配置。
- Node.js 24.13.0、pnpm 10.11.0。使用 `pnpm install --frozen-lockfile` 安装依赖，`pnpm docs:dev` 本地开发，`pnpm docs:build` 构建，`pnpm docs:preview` 预览。
- Cloudflare Pages 项目 `mypersonalblog`，根目录构建 `pnpm docs:build`，产物 `docs/.vitepress/dist`。生产自动部署启用；只允许 `mc/*` 功能分支自动预览。
- GitHub Actions 对 MC 生产提交与 PR 执行构建和栏目标题检查，不负责托管。原始 `main` 历史分支保留旧部署工作流和 npm 锁文件。

总体架构：[site-foundation 分支](https://github.com/xuchenxu2004/MyPersonalBlog/tree/site-foundation)。不得把私人文件、草稿或个人站点开发工作区混入公开提交。
