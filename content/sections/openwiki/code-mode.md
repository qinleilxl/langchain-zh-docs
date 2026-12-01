---
title: Code mode
titleZh: 代码模式
source: https://docs.langchain.com/oss/openwiki/code-mode
status: translated
descriptionZh: 使用 OpenWiki 为编程智能体生成和维护仓库文档。
---

# 代码模式

代码模式在 `openwiki/` 中生成仓库 Wiki，长期记录架构、集成和工作流程等信息。编程智能体使用这些内容作为上下文，在项目中工作得更快，减少反复探索和令牌开销。人也可以阅读同一份 Markdown，不过主要读者是智能体。OpenWiki 在 `AGENTS.md` 中维护链接 Wiki 的指引；如果已有 `CLAUDE.md`，其中会通过 `@AGENTS.md` 导入同一份指引。

`openwiki`、`openwiki --init` 与 `openwiki --update` 都会在代码模式下运行。也可显式传入模式：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki code --init
openwiki code --update
openwiki code --update --print
```

再次运行 `openwiki --init`，会用新生成的 Wiki 和事实声明替换已有生成结果，同时保留用户编写的 `openwiki/INSTRUCTIONS.md`。如果仓库检出目录会持久保留，OpenWiki 将进行中的任务记录在 `openwiki/.run.json`。意外中断后重跑同一命令，会继续处理保存在磁盘上的页面队列。临时 CI 执行器如果没有保留工作区，失败后会重新开始。如果新运行状态还未成功保存，初始化失败会恢复先前的 Wiki。

若想用其他语言生成 Wiki，可传入 `ko`、`zh-CN` 或 `pt-BR` 等 BCP-47 语言区域标记：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki --init --language ko
```

还可以在 Codex、Claude Code、OpenCode、Cursor、IBM Bob、Kiro、Oh My Pi 或 Antigravity 中运行 OpenWiki。详情见[编程智能体集成](/oss/openwiki/integrations)。

## 并行页面工作进程 {#parallel-page-workers}

原生 CLI 的初始化与更新可以同时编写多个页面。设置并发数：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_PAGE_CONCURRENCY=4 openwiki --update
```

并发数默认是 `1`，可在 `1` 到 `8` 之间设置。建议从 `2` 到 `4` 开始，并留意提供商速率限制。编程智能体集成仍按宿主的顺序处理页面；此设置只影响原生 CLI 的工作进程。

每个工作进程负责一个页面，已完成的页面会持久保存，恢复运行时以页面为单位继续。快速入门页最后编写，以便链接到它所指引的页面。如果某个工作进程触发提供商的速率限制，当前运行剩余时间的并发数会降低 1。它正在编写的页面会恢复到之前的状态，并在下次更新时继续处理。

提供商请求默认重试 `3` 次；`OPENWIKI_PAGE_CONCURRENCY` 大于 `1` 时默认重试 `5` 次。可用 `OPENWIKI_PROVIDER_RETRY_ATTEMPTS` 改写，值须为正整数。

## 代码模式生成的文件 {#what-code-mode-produces}

初始化或更新成功后，仓库通常包含：

- **`openwiki/`**：生成的 Markdown Wiki，包括快速入门、架构、运维及相关主题。
- **`openwiki/INSTRUCTIONS.md`**：用户编写的文档范围与优先事项。初始化和更新时会读取；可直接编辑，也可在聊天中让 OpenWiki 修改。常规运行不会改写此文件。
- **`openwiki/.claims/`**：结构化的事实声明附属文件，用带版本的仓库证据为页面中的事实提供依据。
- **`openwiki/.page-manifest.json`**：页面级进度和源证据检查点，用于恢复生成。
- **`openwiki/.last-update.json`**：最近一次成功检查文档的元数据，包括无需变更的更新。
- **`AGENTS.md`**：不存在时创建；之后更新 `<!-- OPENWIKI:START -->` 到 `<!-- OPENWIKI:END -->` 之间的指引，告诉编程智能体何时查看 Wiki。
- **`CLAUDE.md`**：只更新已有文件。受管理区块会导入 `@AGENTS.md`，让 Claude Code 读取同一套指令。文件不存在时不会创建。

运行期间，`openwiki/.run.json` 会记录有序页面队列的检查点；成功结束后删除此文件。

## 有据可查的事实声明 {#grounded-claims}

OpenWiki 跟踪文档背后的重要事实，而非只记录 Markdown 文件上次何时生成，使代码 Wiki 能够随依据变化而纠正。事实声明涵盖未来智能体会依赖的内容，例如代码行为、职责、架构、数据流、不变量、失败语义、配置和安全边界。每条声明指向精确的仓库证据，例如 `repo://src/server.ts#L40-L82`，并记录 OpenWiki 在声明成立时所见的证据版本。

Markdown 正文保持清晰。结构化声明存放在 `openwiki/.claims/`。页面提交时，OpenWiki 保存核对后的事实声明，将验证结果写入 OKF 前置元数据，并验证完整结果，然后才将页面任务标记为完成。事实声明适用于仓库代码 Wiki 与仓库证据。仅从连接器得到的事实（包括只有 LangSmith 轨迹支持的发现）不纳入声明。

更新时只核对需要处理的声明。页面工作进程提交确认、修订、新增或撤回决定，其余声明保留稳定 ID，其内容和证据不会再次交给模型处理。由宿主驱动时，可通过可选 MCP 工具 `openwiki_inspect_page_claims` 查看当前页面的完整声明集合。

## Markdown 输出 {#markdown-output}

OpenWiki 持久保存的是 Markdown（OKF），并不是静态 HTML 网站。要在浏览器中查看，可运行 [`openwiki visualize`](/oss/openwiki/visualize)。该命令只在本机（`127.0.0.1`）启动查看器；也可以[导出静态查看器](/oss/openwiki/visualize#export-a-static-site)用于托管。

## 开放知识格式 {#open-knowledge-format}

OpenWiki 在代码模式和个人模式下都可生成 [Google 开放知识格式（OKF）](https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md) v0.2 文档包：

- **概念**是普通的 Wiki Markdown 页面，每页记录一个主题。每个概念都包含 YAML 前置元数据，`type` 不能为空，其他标准字段可选。
- 新增或首次初始化的页面会写入 `generated: {by, at}`。更新时，正文即使只改了空白也会刷新此标记；正文不变则保留原事件，只修改前置元数据不会刷新。生成者通常记录为 `openwiki/<version>`，也可能是编程智能体宿主。
- 仓库页将有据可查的事实声明中的证据写入 `sources`。OpenWiki 核对由自身按确定规则标识的条目，保留独立编写的来源。
- 仓库页只有在成功提交后才获得 `verified: {by: openwiki/<version>, at: ...}`。提交须核对一组完整且非空的事实声明、通过最终证据复查并持久保存声明文件。
- `index.md` 与 `log.md` 是**保留**的辅助文件，不属于概念。根索引声明 `okf_version: "0.2"`。
- 如果存在 v0.2 可选的来源、可信度与生命周期字段（`sources`、`verified`、`status`、`stale_after`），OpenWiki 会验证它们。生成者自定义的扩展字段会在更新和迁移时保留。
- 概念文档之间用标准 Markdown 链接表达关系。

## LangSmith 连接器 {#langsmith-connector}

**LangSmith** 连接器会读取选定项目近期的 LangSmith 轨迹，包括工具调用、结果和延迟，使仓库 Wiki 不仅能说明源码逻辑，还能反映代码实际运行时的行为。

以代码模式执行 `openwiki --init` 时，在资料来源菜单中添加 LangSmith，选择工作区区域（美国、欧盟或亚太），再列出要写入文档的项目。OpenWiki 会生成可提交至版本库的 `openwiki/.langsmith.json`，只记录工作区和项目名称，不包含密钥。API 密钥从环境读取：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_LANGSMITH_API_KEY="<your-langsmith-key>"
```

本地设置向导可将密钥保存到 `~/.openwiki/.env`。CI 中应将其设为仓库密钥，并导出为本次运行的环境变量。

LangSmith 密钥绑定到特定工作区与区域。若要为多个工作区中的项目编写文档，请按工作区分别添加条目，并为其配置独立密钥，例如 `OPENWIKI_LANGSMITH_API_KEY_2`、`OPENWIKI_LANGSMITH_API_KEY_3` 等。连接器使用的官方主机为美国 `api.smith.langchain.com`、欧盟 `eu.api.smith.langchain.com` 和亚太 `apac.api.smith.langchain.com`。

## 忽略路径 {#ignore-paths}

在仓库根目录创建 `.openwikiignore`，防止生成文档时读取或描述私有、自动生成或不相关的路径。支持注释、空行、`*` 与 `**` 通配符、目录规则以及 `!` 反选：

```txt theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
secrets/
*.log
!logs/keep.log
```

如果 `.openwikiignore` 有生效规则，OpenWiki 会过滤文件系统查找并限制 Shell 执行，避免访问被忽略的路径。负责仓库的智能体使用受限的文件系统工具，不会任意执行宿主机命令或无限制地查看仓库。

> [!NOTE]
>
> 这是读取边界：生成文档时不会读取、扫描或复制被忽略的路径。这并不保证永远不提到相关主题，因为智能体仍可能从允许的证据（例如测试、README、提交信息或已有 Wiki）推断出被忽略区域的情况。

## 图表 {#diagrams}

如果 Mermaid 图表比文字更容易阐明概念，OpenWiki 会插入图表。每次运行后都会验证 Mermaid 代码块。验证失败的会就地改为含简短说明的 `text` 代码块，之后运行 `--update` 时会尝试修复。

若要使验证结果更接近 GitHub 的渲染效果，可在运行 OpenWiki 的环境中安装 Mermaid 解析器：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npm install mermaid jsdom
```

如果解析器已安装，OpenWiki 就使用它；否则回退到轻量检查。两种情况下都能生成图表。

## 自定义 Wiki 编写要求 {#customize-the-wiki-brief}

编辑 `openwiki/INSTRUCTIONS.md`，指定仓库文档的范围、优先事项和写作约定，例如语气、术语、要着重说明或跳过的地方。OpenWiki 在初始化或更新时读取此文件。也可以让 OpenWiki 在聊天中修订文件：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki "Update openwiki/INSTRUCTIONS.md to prioritize the public API and skip internal tooling"
```

常规的 `--init` 或 `--update` 不会改写此文件。

## 另请参阅 {#see-also}

- [编程智能体集成](/oss/openwiki/integrations)
- [搜索和链接 Wiki](/oss/openwiki/search-and-link)
- [可视化 Wiki](/oss/openwiki/visualize)
- [自动更新](/oss/openwiki/automate-updates)
- [自定义 OpenWiki](/oss/openwiki/customize)
- [个人模式](/oss/openwiki/personal-mode)

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/openwiki/code-mode.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
