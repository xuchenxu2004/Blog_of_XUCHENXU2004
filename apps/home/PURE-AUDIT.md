# Pure 主页源码对照

对照 [上游仓库](https://github.com/cworld1/astro-theme-pure) 的文件内容，以 Git blob SHA 标识版本。范围为首页和共用外壳，不包含博客、文档站、第三方服务或所有依赖。

- `src/pages/index.astro`  `f5eec2cd9ffc12fe7e65a6059c4585f388ce9d0e`
- `src/layouts/BaseLayout.astro`  `2cd33760dd152fc6c16b0bf17035e1e135fadbe4`
- `src/components/BaseHead.astro`  `ce2958d27fca817095e24e53aa2429f274dab25d`
- `src/components/home/Section.astro`  `0b30b3fab6146ea3561bdbaf4e38885703d55561`
- `src/components/home/ProjectCard.astro`  `0d0755702fcf9d013d8070a68da626e1eda62f20`
- `src/assets/styles/global.css`  `b00c11d9b93de0ae6713979838a93810d194df17`
- `src/assets/styles/app.css`  `2cba8774867c1afbea8a7d9db85d3dc69fad10de`
- `packages/pure/components/basic/Header.astro`  `3101092ab2e7aafada6a05d9d67e947be595a95d`
- `packages/pure/components/basic/Footer.astro`  `c3b6540e78fa0d22d7a0dbba1e345bb3cdd3f7c3`
- `packages/pure/components/pages/PostPreview.astro`  `96b5014ee6dfd8543780c9da6518f63c1c825747`

## 行为与差异

- 首屏头像区、内容区分别延迟 50 和 100 ms，上移 2rem 并淡入 300ms。减少动态效果时本地完全关闭动效，上游缩短到 100ms。
- Header 超过 20px 收拢，桌面两侧各留约 8%，宽度过渡 300ms，背景和边框 150ms。按站主要求保留深滚动常驻，上游在 350px 后继续向下时隐藏。移动端保留原生 details 和本地双语菜单，展开动画 300ms，关闭即时。外观保留三选菜单，上游是循环切换及提示。
- 首页最近文章上限 10，按本站公开规则过滤。保留 ISO 日期，不提供上游置顶、文章封面及外链元数据。入口图片使用原模板素材，明暗透明度 60%/35%，悬停恢复原图。
- 主页保留系统字体、自适应字号、个人简介、X 头像、项目与兴趣。未引入 Satoshi、独立搜索页、远程随机引言、演示履历、备案、RSS 和政策链接。上游模板按钮改为知识库入口。
- 校验时检查首页初载、中途刷新、跨越阈值、滚动至底部再返顶、菜单、键盘焦点、深浅色、手机及中等宽度。单元测试只覆盖状态逻辑，外观仍需浏览器验收。

## 字体、外观、搜索与 RSS 补齐

| 上游文件 | Git blob SHA |
| --- | --- |
| `astro.config.ts` | `30f33dbe81c27e156a85f2d7ad93b8df9912fd56` |
| `packages/pure/utils/theme.ts` | `7797e52678e306136bedb0d580c8595c68eea5e4` |
| `packages/pure/components/basic/ThemeProvider.astro` | `19145c6689fb3ce63999a13550c128138b1da4e3` |
| `src/pages/search/index.astro` | `53f304fb80e8187c2271766297923bfc4f73cee8` |
| `packages/pure/components/pages/PFSearch.astro` | `aac2a62b942ee0a62538c7b1150381069daf9bb1` |
| `src/pages/rss.xml.ts` | `b64c94b7165ff7a3e0fde5e5645b1d7c3226d4a3` |
| `public/scripts/pretty-feed-v3.xsl` | `dfdb0fe6b48c0e35bfa5bd10bb6d65b050cb25d3` |

- 本节替代上文关于四项未引入功能的记录。字体使用实际原版 Satoshi Latin 400/500 正体 WOFF2，中文使用系统字体。根据 [Fontshare ITF FFL](https://www.fontshare.com/licenses/fs-1-1)，本地字体文件只作为本站自托管资源，不提交裸字体文件至公共源码库。没有本地字体时，使用 Fontshare 官方 CSS，部署时应检查字体加载。
- 外观按钮采用 system → dark → light → system 循环，提示 3 秒。保持现有偏好键，修复系统外观变化时覆盖显式选择的情况。
- Pagefind 1.5.2（与原版一致），沿用 Default UI 的随 CLI 输出版本、颜色变量、无缩略图及小节命中。构建时从同仓库公开博客文章 HTML 创建索引，结果链接保留博客独立域名。搜索页保留双语路由。由于原版一样仅在构建后生成索引，本地验收使用 preview。
- RSS 使用 @astrojs/rss 4.0.19、原版 Pretty Feed XSL、原始发布日期、完整正文和绝对文章链接；支持 updated 字段，头部提供自动发现，页脚提供订阅入口。不存在演示文章或草稿。
- 构建验证：3 项单测通过，类型检查无错误与警告，7 个页面、RSS 和 4 篇公开文章 Pagefind 索引生成成功。`Minecraft` 和 `发布台` 在浏览器命中预期文章。主题循环及刷新保持实测通过。

- Chrome 当前版本已移除 XSLT 渲染，浏览器直接打开 XML 会显示未格式化的数据，新增与 Pretty Feed 对应的 HTML 订阅预览 `/rss/`。RSS XML 和自动发现地址仍为 `/rss.xml`。本地博客预览实际端口为 4175，搜索结果已成功打开对应文章。

- 生产构建增加 Fontshare 官方 Webfont 下载，避免公开 Git 仓库分发裸字体；只在下载失败时使用官方 CSS 回退。
