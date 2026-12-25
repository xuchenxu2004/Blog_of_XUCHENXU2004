# XUCHENXU2004 · 个人博客
本应用基于 Mizuki v9.0（上游 `matsuzaka-yuki/Mizuki`，提交 `14da426`），保留主题原有导航、响应式布局、目录、明暗切换和页面过渡。上游许可证与第三方声明保留在本目录。正式域名：https://blog.xuchenxu2004.com/

## 开发与部署
- Node 24.13.0、pnpm 10.11.0（沿用 Cloudflare Pages 生产项目设置）。
- `pnpm install --frozen-lockfile`，`pnpm dev`：开发预览 5175。
- `pnpm check`：Astro 类型检查。
- `pnpm build`：构建静态页面、检查全局样式、生成 Pagefind 索引、检查字体加载。
- `pnpm preview`：构建产物预览 4175。
- Cloudflare Pages 项目 `xu-blog`，生产分支 `site-foundation`，构建根目录 `apps/blog`，命令 `pnpm build`，输出 `dist`。无需调整域名。

## 内容兼容
文章仍使用 `src/content/posts/*.md`；原 `date`、`draft`、`publication`、`updated`、分类与标签格式不变；加载器映射到 Mizuki 的 `published`。仅明确 `draft: false` 且 publication 缺省或为 published 的文章可见。原 `/posts/<文件名>/` 路由保持。发布台和个人主页继续读取原有文章目录。草稿可保留在源码中，但请勿将私人内容提交 Git。

## 个性化配置
- `src/config/siteConfig.ts`：品牌、系统字体、主题色、单张背景图、特色页面。
- `src/config/backgroundWallpaper.ts`：全屏壁纸。
- `src/config/profileConfig.ts` 和 `navBarConfig.ts`：个人资料和跨站导航。
- `src/config/sidebarConfig.ts`：侧栏。
- `src/styles/markdown.css`：正文排版。
- `public/assets/personal/mountain-dusk.png`：已确认的首版个人背景图；`public/xu-preview.svg`：品牌标记。
- 未填写的主题示例栏目、评论、看板娘、音乐均关闭；未设置文章许可协议，待站长明确决定。
- 上游源码与主题配置保留供未来二次开发；谨慎启用未配置的特性。背景、作者资料和功能无需重新选择主题即可修改。

## 回退
上一版正式博客在迁移提交的父提交中。如果需要回退，仅恢复该提交的 `apps/blog` 目录并构建部署，不影响其他应用。
