# Xu. Web Clipper 收藏模板

这两个 JSON 文件是为当前 Xu's Vault 设计的 Obsidian 官方 Web Clipper 导入模板。它们不会安装浏览器扩展，也不包含账号凭证或私人笔记。

| 模板 | 使用方式 |
| --- | --- |
| `01-quick-capture.json` | 推荐默认：保存标题、网址、网页描述、日期、标签；如提前选中文字，则保留选段。不自动复制完整网页。 |
| `02-private-article.json` | 明确选择全文剪藏时使用：将 Web Clipper 提取的正文（或当前选段/高亮）保存为私人阅读资料。 |

## 第一次配置

1. 在 Chrome 打开 [官方扩展页](https://chromewebstore.google.com/detail/obsidian-web-clipper/cnjifjpddelmedmihgijeibhnjfabmlf)，确认由 obsidian.md 发布；安装前阅读 Chrome 的权限提示。
2. 打开 Web Clipper → Settings（设置）→ General（常规），在 Vaults（仓库列表）中添加 `Xu's Vault`。选择它作为保存目标。
3. 进入任一模板设置，点击 Import（导入），分别选本目录中的两个 JSON 文件。将「Xu. 快速收藏」拖到模板列表首位作为无匹配规则时的默认模板。
4. 保持 Interpreter（解释器/AI 模型）关闭；模板使用本地网页变量而非外部模型。
5. 打开一篇普通公开网页，在剪藏弹窗检查标题、原始链接、目标仓库以及 `00-Inbox`，再点击 Add to Obsidian。首次可能需要确认打开 Obsidian 应用的浏览器提示。

## 日常使用

- 在网页上用 Cmd+Shift+O 打开剪藏弹窗（默认快捷键；如冲突，请检查扩展快捷键）。选择快速收藏或私人文章剪藏，检查弹窗预览并保存。
- 需要摘录时，先选中希望保留的文字；想保存完整文章时，确保是授权可供个人阅读保存的内容，选择私人文章剪藏。
- 生成的 Markdown 会使用 YYYY-MM-DD + 网页标题作为文件名，默认存入 `00-Inbox`，属性包括 title、description、url、captured、type、tags、status、publish_to；状态 unread，建议去向 private。实际网页标题可能重复，保存前检查文件名。
- 筛选后使用本地内容发布台导入个人整理过的 Markdown 笔记。模板中的页面描述是原网页元数据，不是你自己的摘要；公开前应重写摘要、选择稳定短名、确认来源 URL 无私人参数，且移除不适合转载的正文、选段、图片和隐藏信息。
- 原库在 iCloud 数据目录；Web Clipper 写入 Obsidian，通过已设定的 iCloud 存储机制保存，不代表已在其他设备同步或已上线。没有后台自动扫描所有网页、自动推送 GitHub 或自动部署。

参考：[官方模板文档](https://obsidian.md/help/web-clipper/templates) · [官方变量文档](https://obsidian.md/help/web-clipper/variables) · [官方保存操作](https://obsidian.md/help/web-clipper/capture)。

这两个模板的 JSON 结构和模拟生成的 Markdown 导入可通过项目测试检查。浏览器扩展安装、实际剪藏以及模板导入还需在用户浏览器完成验证。
