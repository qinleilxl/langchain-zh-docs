---
title: Command reference
titleZh: CLI 命令参考
source: https://docs.langchain.com/oss/openwiki/cli-reference
status: translated
descriptionZh: OpenWiki 命令用法、选项和连接器子命令。
---

# CLI 命令参考

OpenWiki 以一个名为 `openwiki` 的可执行程序提供，支持交互式聊天及单次运行。安装和初次使用见[快速开始](/oss/openwiki/quickstart)。

## 核心命令 {#core-commands}

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Interactive chat in code mode (current repository)
openwiki
openwiki "Please generate documentation for this repository"

# Personal mode
openwiki personal
openwiki personal --init
openwiki personal --update

# Explicit code mode
openwiki code --init
openwiki code --update
openwiki code --update --print

# Defaults to code mode and specify a language
openwiki --init
openwiki --update
openwiki --init --language ko

# One-shot print mode
openwiki -p "Summarize what you can do"

# Explore the wiki locally or export a static visualizer
openwiki visualize
openwiki visualize openwiki --port 4400 --no-open
openwiki visualize openwiki --export docs/openwiki-visualizer

# Link repository wikis into a workspace
openwiki link
openwiki workspace use payments
openwiki workspace current
openwiki workspace clear

# Coding-agent integrations
openwiki integrations list
openwiki integrations install codex
openwiki integrations install omp
openwiki integrations install antigravity
openwiki integrations uninstall codex

# Help
openwiki --help
```

### 常见选项 {#common-flags}

| 选项 | 说明 |
| --- | --- |
| `--init` | 生成初始文档，默认使用代码模式。再次运行时从头生成仓库 Wiki，并保留 `openwiki/INSTRUCTIONS.md`。在 TTY 中未加 `--print` 时会流式输出智能体结果，成功后自动退出。不能与 `--update` 同用。 |
| `--update` | 更新已有文档，默认使用代码模式。在 TTY 中未加 `--print` 时会流式输出智能体结果，成功后自动退出。不能与 `--init` 同用。 |
| `-l`、`--language <locale>` | 按指定的 BCP-47 语言区域标记生成 Wiki，例如 `ko`、`zh-CN` 或 `pt-BR`。不接受无法识别的值。 |
| `--mode <personal\|code>` | 在个人知识库和仓库文档模式之间选择。 |
| `-p`、`--print` | 运行一次，输出智能体的最终回复后退出。需要提供消息或命令。交互式聊天不加 `--print` 时会保持开启，等待后续输入。 |
| `--modelId` 或 `--model-id` | 选择本次运行的模型 ID。 |
| `--debug` | 输出更全面的失败信息，包括被包装错误（例如「Connection error.」）的最内层原因。 |
| `--telemetry-file=<path>` | 另将本次运行的遥测载荷写到本地 JSON 文件。 |
| `-h`、`--help` | 打印用法。 |

## 可视化 {#visualize}

可以用交互式节点图和实时 Markdown 阅读器浏览生成的 Wiki，也可以导出为静态站点：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki visualize
openwiki visualize openwiki --port 4400 --no-open
openwiki visualize openwiki --export docs/openwiki-visualizer
openwiki visualize ~/.openwiki/wiki
```

详情见[可视化 Wiki](/oss/openwiki/visualize)。

## 搜索和链接 {#search-and-link}

把相关仓库的 Wiki 组合起来，并管理当前用于搜索的工作区：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki link [directory]
openwiki workspace use <name>
openwiki workspace current
openwiki workspace clear
```

关于 MCP 搜索和读取工具、工作区范围规则与示例，见[搜索和链接 Wiki](/oss/openwiki/search-and-link)。

## 编程智能体集成 {#coding-agent-integrations}

将 OpenWiki 安装到宿主编程智能体中。生成过程由宿主模型和仓库工具驱动，OpenWiki 负责持久管理各页面任务的生命周期：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki integrations list [--project [path]]
openwiki integrations install <codex|claude|opencode|cursor|bob|kiro|omp|antigravity> [--force] [--project [path]]
openwiki integrations uninstall <codex|claude|opencode|cursor|bob|kiro|omp|antigravity> [--project [path]]
```

详情见[编程智能体集成](/oss/openwiki/integrations)。

原生 CLI 运行可通过 `OPENWIKI_PAGE_CONCURRENCY` 提高页面任务的并发数（`1` 到 `8`，默认 `1`）。见[并行页面工作进程](/oss/openwiki/code-mode#parallel-page-workers)。

## 认证和连接器 {#auth-and-connectors}

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# List supported auth providers and status
openwiki auth

# Browser OAuth; save tokens to ~/.openwiki/.env and create connector config when possible
openwiki auth gmail
openwiki auth notion
openwiki auth slack
openwiki auth x

# Regenerate connector config from saved auth env vars
openwiki auth configure <provider> [--force]

# List live MCP tools for MCP-backed providers
openwiki auth tools <provider>

# Run source-specific connector ingestion
openwiki ingest <source|source-instance|all>

# HTTPS tunnel for Slack OAuth; saves OPENWIKI_HTTPS_OAUTH_REDIRECT_URI
openwiki ngrok start [url] [--port <port>]
```

## 定时任务（macOS） {#cron-macos}

管理[个人模式](/oss/openwiki/personal-mode)资料来源的可选定时任务。在 macOS 上，OpenWiki 可把运行计划安装为用户 LaunchAgent，定期刷新 Gmail、网页搜索等来源。以下命令可列出、暂停、恢复或删除这些计划：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki cron list
openwiki cron pause <source|all>
openwiki cron resume <source|all>
openwiki cron delete <source|all>
```

`cron delete` 会删除保存的运行计划并卸载对应 LaunchAgent。它不会删除认证、连接器配置、原始数据或 Wiki 内容。

## 斜杠命令（交互模式） {#slash-commands-interactive}

在交互式聊天中可使用以下命令：

- `/api-key`：更新当前提供商的 API 密钥，输入时隐藏内容。
- `/langsmith-key`：更新或清除 LangSmith 跟踪凭据，输入时隐藏内容。
- `/provider` 和 `/model`：切换当前会话的提供商或模型，保存到 `~/.openwiki/.env`。
- `/effort`：为受支持的 OpenAI GPT-5.6、NVIDIA NIM、Gemini 和已启用此选项的 OpenAI 兼容模型设置推理强度。用 `/effort default` 恢复提供商默认值。
- `/init` 和 `/update`：在当前会话中启动初始化或更新。
- `/exit`：退出应用。

## 另请参阅 {#see-also}

- [编程智能体集成](/oss/openwiki/integrations)
- [搜索和链接 Wiki](/oss/openwiki/search-and-link)
- [个人模式](/oss/openwiki/personal-mode)
- [模型提供商](/oss/openwiki/providers)
- [自动更新](/oss/openwiki/automate-updates)

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/openwiki/cli-reference.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
