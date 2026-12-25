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

## 个人主页主题

默认使用 `src/themes/pure/`（参考 [Astro Theme Pure](https://github.com/cworld1/astro-theme-pure)，Apache-2.0）。这是适配 Xu 四站架构的轻量版本，不安装上游整套博客模板。现有摄影风格的组件和样式保留在原路径，设置 `PUBLIC_HOME_THEME=legacy` 即可在构建/开发时切回。

- 新版沿用个人介绍、中英双语、独立关于页、三站入口和 GitHub 链接。
- 近期文章由 `src/content.config.ts` 在构建时从同仓库 `../blog/src/content/posts` 读取，沿用博客的公开筛选条件，不产生本地文章路由。文章更新后重新构建主页即可刷新列表。
- 现有头像尚未指定，继续使用 Xu 字标；不添加虚构履历、照片或技能。
- 新版不展示全屏壁纸、雪花、鼠标粒子；旧版仍然保留。
- 上游项目许可证位于 `public/licenses/astro-theme-pure.txt`。

Pure 主页的栏目采用上游 Section 的左右布局、顶部渐变和对应的项目封面样式。 `public/pure-covers/` 内的 AVIF 封面来自 [Astro Theme Pure 模板](https://github.com/cworld1/astro-theme-pure/tree/main/src/assets/projects)，仅作为站点入口装饰，不代表站主摄影作品。

### Pure 导航交互验收

- 对照上游 `Header.astro`，滚动超过 20px 后收窄为圆角悬浮栏（约 300ms 过渡），回到顶部恢复透明宽版。按站主需求，深度滚动仍保持可见，而非上游超过 350px 下滑隐藏。
- 滚动锚点留出导航空间，外观菜单与移动菜单保持可用，并遵循系统减少动态效果偏好。
- 修改后执行 `pnpm --dir apps/home test`、`pnpm --dir apps/home check`、`pnpm --dir apps/home build`，再在浏览器检查顶部、下滑、深度滚动、回到顶部、深浅色及窄屏菜单。

### Pure 字体、搜索及 RSS

- 原版 Satoshi 字体，本地可使用 Fontshare 的合法 WOFF2 正体 400/500（`public/fonts/satoshi-regular.woff2`、`public/fonts/satoshi-medium.woff2`）；字体文件不随公共源码库分发，没有本地文件时，构建脚本从 Fontshare 官方接口下载原始 Webfont，自托管在构建产物中；下载失败时使用官方 CSS 作为回退。中文使用本机中文字体。
- 导航栏图标按系统 → 深色 → 浅色循环，记忆当前外观。
- `pnpm build` 使用 Pagefind 1.5.2 在构建结束生成全文索引，`pnpm preview` 可使用搜索。开发模式无索引。结果指向独立博客，公开文章筛选与主页一致。
- `/rss/` 为浏览器订阅预览（兼容不支持 XSLT 的 Chrome），`/rss.xml` 为 RSS 订阅地址，与搜索使用相同公开文章，正文内链接改为博客绝对地址。
- 本地构建时可配置 `PUBLIC_HOME_URL=http://127.0.0.1:4173/` 与 `PUBLIC_BLOG_URL=http://127.0.0.1:4175`，正式构建须使用正式站点地址。具体对照见 `PURE-AUDIT.md`。
