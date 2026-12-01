# LangChain 中文文档

这是独立制作的简体中文翻译，不是 LangChain 官方站点。

[在线阅读](https://langchain-python-zh.qinleilxl.chatgpt.site/) · [LangChain 官方文档](https://docs.langchain.com/)

欢迎提交翻译修正。若报告内容问题，请注明中文页 URL、对应的官网原文及具体段落。

## 文档范围和版本

- Python 指南以官方 [LangChain Python 文档](https://docs.langchain.com/oss/python/langchain/overview) 为范围。
- 包含官方导航下的 60 个条目（含一页共享的 Deep Agents 检索章节），以及其他导航项下同属 LangChain Python 路径的 11 个教程或资源页。
- 导航以 [04d4d4a](https://github.com/langchain-ai/docs/tree/04d4d4a45cb57537c3d6e977f25333f2c5a4881b) 为准，正文使用 2026-11-14 读取的官方 Python Markdown。后续官方版本可能更新；每页都有原文链接。
- LangChain 指南左侧可切换 Python 与 TypeScript。两侧都提供站内中文译文；已有同主题译文时直接对照，没有时打开 TypeScript 概览并标注待翻译。TypeScript 的目录以同一上游导航版本为准，已完成的指南使用 2026-11-14 读取的[官方 TypeScript 文档](https://docs.langchain.com/oss/javascript/langchain/overview)。新增译文放在 `content/typescript/<页面路径>.md`，需要 `titleZh`、正式来源 `source` 和 `status: translated`。TypeScript 侧栏、搜索与翻页只打开已发布的译文。
- LangChain、LangGraph、LangSmith 等产品名和 API 标识符不翻译。技术术语在适当位置采用英文与释义并列，正文使用自然中文。示例代码保留原样。

## 中文栏目与 API 参考

- 顶部导航统一指向站内页面。LangChain 保留原有 71 篇指南；其余八栏按照同一上游版本提供多级栏目目录，逐栏显示中文译文覆盖率。已有译文打开站内文档，待翻译条目明确标记且不可点击。部分栏目也会复用已有的 LangChain 译文。
- 其余八栏的范围记录在 `data/section-inventory.json`。新译文放在 `content/sections/<栏目>/<条目>.md`，保留官方来源、英文标题、中文标题和原始示例；只发布带 `status: translated` 的完整译文。需要用上游锚点时，在译文标题中保留 `{#original-heading-id}`。
- Python 集成在 25 篇侧栏导航页之外，还单独追踪官方目录可找到、且在同一固定版本中有源码的详情页。范围见 `data/integration-catalogue-inventory.json`，进度见 `/sections/integrations/catalogue/`。详情译文按官方 Python 集成 URL 的末段路径放在 `content/sections/integrations/<相对路径>.md`，`source` 使用清单内的官方规范 URL。仅固定源码中存在、但未出现在核对的官方目录中的条目不计入公开详情覆盖率。
- API 参考（`/reference/`）的开源项目可切换 Python 和 TypeScript（沿用官方 JavaScript API 路径）；LangSmith 另有 Java 和 Go 的中文收录目录与独立搜索。中文详情保留标识符、签名和必要的源码版本链接；未收录的符号继续指向官方英文原文。
- `data/reference-inventory.json` 保存 2026-11-14 的范围快照，由上游站点地图、官方目录和已单独核实的页面归并去重。此范围不是完整上游网站，未核实的链接不计入。各语言页显示快照内的译文数，并单列快照外已收录的译文。
- 新参考页须使用官方路径：Python 可使用原有 `content/reference/<path>.md`；TypeScript、Java、Go 分别使用 `content/reference/javascript/<path>.md`、`content/reference/java/<path>.md`、`content/reference/go/<path>.md`。Java 和 Go 有独立的官方语言入口；只有完整入口页译文可放在对应语言目录的 `_landing.md`，普通目录页不算译文。
- 新页面在审核原文、签名、参数、返回值、示例、锚点和许可后，设置 `status: translated`。页面还需有 `source`、`title`、`kind`、`descriptionZh` 和实质中文正文，可添加 `qualifiedName`、`version`、`sourceDate`、`codeSource`、`licenseSource`。用 `draft`、`partial` 或 `pending` 标记未完成的内容；这些页不会发布或进入搜索。已有 Python 译文的兼容白名单不会扩大。
- Java 和 Go 的上游 Markdown 导出可能误用 JavaScript 名称或链接。翻译时应核对实际语言的 HTML、源码提交和签名，不能直接复用导出链接。
- 指南内的 API 链接仅在对应中文路由和锚点都存在时改写。已核对的旧版 API 地址由 `data/reference-aliases.json` 映射；新增别名需要在同一构建中发布目标条目。
- 上游项目许可随项目而异：[LangChain 参考](LICENSE.reference-upstream)、[LangGraph 参考](LICENSE.reference-langgraph)、[LangSmith Java 参考](LICENSE.reference-langsmith-java)、[LangSmith Go 参考](LICENSE.reference-langsmith-go)。收录其他项目时应核查实际源码版本的许可及通知要求。

## 本地构建

需要 Node.js 22 或以上。安装依赖后运行：

```sh
npm ci
npm test
npm run build -- --strict --release
python -m http.server 8080 --directory dist
```

静态输出位于 `dist/`，应部署在域名根路径。本地预览访问 http://localhost:8080/。发布构建要求 71 篇 LangChain Python 指南和 TypeScript 概览全部翻译完成，并检查已发布页面的本地链接与锚点。使用 `--require-all-typescript-guides` 同时校验固定目录中的 71 个 TypeScript 指南入口，使用 `--require-all-sections` 校验八栏的固定版本侧栏。外部学院网站不属于指南翻译范围，学院入口保留官方链接。`build-report.json` 列出各栏覆盖率和待翻译条目。`--require-all-reference` 另外检查固定快照内四种语言的 API 条目，快照外或未核实页面不计入；这项检查仍有待译条目。站内搜索在浏览器本地运行，不索引草稿或待翻译页面；TypeScript 指南和 API 参考各自搜索当前语言。

集成详情覆盖率与侧栏的覆盖率独立。运行 `npm run build -- --require-all-integration-catalogue` 可检查已核对的详情页是否全部译完。普通发布构建会验证已发布详情的站内链接和锚点；官方链接仅在本地译文和对应锚点均存在时改写。

原始文档版权及 MIT 许可见 [LICENSE.upstream](LICENSE.upstream)。

## 界面与资源

- 外观参照 LangChain 英文官网。站点以 Python 中文文档为主，也收录少数与 Build 导航共用的跨语言资料。「Ask AI」、GitHub 和 LangSmith 指向相应的官方服务。中文搜索和主题设置留在浏览器里，不会把搜索词转发给外部服务。
- 此源码版本不分发 LangChain 或第三方品牌标志及外部架构图片。产品名称只用于指明所译资料，本站是非官方译本。
- Inter 字体依 [SIL Open Font License](assets/fonts/OFL-inter.txt) 随站点提供；中文使用设备的系统字体。
- 代码高亮在构建时由 Shiki 生成，与上游一样使用 Catppuccin Latte（浅色）和 Catppuccin Mocha（深色）。浏览器不需要加载额外的高亮脚本。
- 指南和 API 参考共用带内容指纹的高亮样式。旧页面仍可从 `/assets/styles.css` 取得高亮规则。如果更换主题或删除旧颜色规则，发布时保留上一个版本的指纹样式文件，直到旧页面缓存过期。

### 发布后的代码高亮检查

1. 用未登录的浏览器访问 `/docs/quickstart/`。保留浏览器缓存，正常点击侧栏进入 `/docs/agents/`，再从顶部进入 API 参考并打开一个有签名和示例的条目，如 Python 的 `create_agent` 或 TypeScript 的 `tool`。来回导航，确认首次看到示例时已有多种代码颜色，无需刷新。
2. 在「浅色」「深色」和「跟随系统」三种设置下检查示例与签名，用复制按钮确认缩进、引号及换行保留原样。
3. 在网络面板确认指南和 API 参考引用同一个 `/assets/syntax-<指纹>.css`，首次请求成功且为 CSS；正常导航后允许浏览器复用缓存。`/assets/styles.css` 仍须成功返回。如果发版前能打开旧版本，用同一个浏览器窗口在发版后重复导航，不清除缓存，也不强制刷新。

## 版权与许可

上游许可、版权及第三方素材说明见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

本站原创代码和译文新增部分使用 [MIT 许可证](LICENSE)。上游原始内容、第三方代码、字体及图标仍适用各自的许可；本项目不授予产品名称或商标的权利。
