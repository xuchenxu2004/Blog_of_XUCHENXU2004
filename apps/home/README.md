# Xu · Personal home

Astro 静态页面 + Vue 交互组件。与原有 VitePress 知识库独立安装、独立构建。当前中文主页为 `/`，英文主页为 `/en/`；关于我独立页面为 `/about/` 与 `/en/about/`。

## 本地开发

使用满足 `package.json` 中 engines 要求的 Node.js。在此目录执行 `pnpm install` 后运行 `pnpm dev`。在项目根目录也可以执行 `pnpm --dir apps/home dev`。构建使用 `pnpm build`，产物位于 `dist/`。`pnpm check` 检查 Astro/TypeScript 类型。

## 内容维护

- `src/lib/site.ts` 保存个人名称、公开链接、头像、壁纸和两套语言文本。
- `src/pages/` 保存语言入口；两种语言分别复用 `src/components/Homepage.astro` 和 `src/components/AboutPage.astro`；`SiteHeader.astro` 提供统一导航。
- `ThemeControl.vue`、`WallpaperControl.vue` 管理浏览器交互和本地偏好。
- `public/wallpapers/preview-alpine.jpg` 是 AI 生成的临时示意壁纸，不是站主的摄影作品。收到个人照片后，请替换 `wallpapers` 中的条目（首项为默认壁纸），并将 `site.avatar` 指向公开头像。发布照片前建议清除不希望公开的 EXIF 信息，使用适当尺寸的 WebP/JPEG。
- 当前正式构建不会连接猜测的知识库域名。部署时配置 `PUBLIC_KNOWLEDGE_URL`，本地开发默认指向新版知识库的 5174 端口。博客及信息库分别使用 PUBLIC_BLOG_URL 和 PUBLIC_INFO_URL（本地开发默认 5175、5176）。
- 不使用数据库、外部 API、外部字体或统计服务；中文与英文均预生成 HTML。

## 部署准备

主页和知识库可放在同一个 Git 仓库，也可分别维护。当前主页有独立的 package.json 和 lockfile，构建根目录设置为 `apps/home`，构建命令为 `pnpm build`，静态目录为 `dist`。确认正式域名与知识库地址后再接入 Cloudflare。旧 Vite 主页原型仅在本地 `apps/home-vite-prototype` 保留，不属于当前 Astro 主页。

## 样式与组件参考

参考 [Yiov 的样式美化教程](https://vitepress.yiov.top/style.html) 和 [组件教程](https://vitepress.yiov.top/components.html)，针对当前 Astro + Vue 主页重新实现了首页下划线、记号笔高亮、卡片悬停、链接卡片、技术徽章和鼠标跟随及点击彩色粒子互动。样式集中在 `src/styles/enhancements.css`，`LinkCard.astro` 与 `TechnologyBadge.astro` 用于复用静态展示，`GreetingAvatar.vue`、`PointerEffects.vue` 与 `BackToTop.vue` 负责交互。不依赖 VitePress 的 DOM 类、第三方统计服务或远程徽章图片。尊重系统的减少动态效果偏好。

### 彩纸与雪花

- `PointerEffects.vue`：参考旧 VitePress 主页的 `MouseFollower.vue` 和 `MouseClick.vue`，使用单一 Canvas 实现鼠标周围的彩色跟随拖尾与全页点击爆发，触屏轻触也能触发，滑动则不触发。`GreetingAvatar.vue` 仅负责问候，避免点击头像时重复产生粒子。
- `SnowEffect.vue`：首屏默认下雪，左下角动效按钮可同时开关雪花和鼠标动效，本地记忆偏好；离开首屏或浏览器切到后台会暂停，移动端降低数量。系统开启减少动态效果时两种效果都停用。使用 Vue + CSS 和原生 Canvas 实现，无新依赖。
