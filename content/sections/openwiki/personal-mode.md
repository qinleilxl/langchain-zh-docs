---
title: Personal mode
titleZh: 个人模式
source: https://docs.langchain.com/oss/openwiki/personal-mode
status: translated
descriptionZh: 从已配置的资料来源生成本地个人 Wiki。
---

# 个人模式

个人模式会使用已配置的资料来源（如本地仓库、自定义 MCP、Gmail、Notion、网页搜索、Hacker News、Slack 和 X/Twitter），在 `~/.openwiki/wiki` 中生成本地个人知识库 Wiki。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki personal
openwiki personal --init
openwiki personal --update
openwiki personal --update "Refresh the wiki from configured connectors"
```

个人模式不会让智能体在宿主机上执行 Shell 命令。如果想把个人 Wiki 的状态存放在 `~/.openwiki` 之外，请设置 `OPENWIKI_CONFIG_DIR`。详情见[自定义 OpenWiki](/oss/openwiki/customize#override-the-state-directory)。

## 首次配置 {#first-run-onboarding}

首次配置时，你可以：

- 配置推理提供商、API 密钥和模型
- 设置 LangSmith API 密钥
- 为受支持的资料来源配置连接器
- 选择 Wiki 模板、调整范围，并保存各来源的导入说明及运行计划

**运行计划**是为某个连接器来源设置的可选 cron 任务，例如定期刷新 Gmail 或网页搜索。OpenWiki 将 cron 表达式和相关设置，连同模板、已连接来源、各来源的导入说明等偏好，一起保存到 `~/.openwiki/onboarding.json`。适用于整个个人 Wiki 的指令单独保存在 `~/.openwiki/INSTRUCTIONS.md`。

在 macOS 上，OpenWiki 可将受支持的计划作为用户 LaunchAgent 安装到 `~/Library/LaunchAgents/`。这些任务执行 `openwiki --update --print`，并将日志写到 `~/.openwiki/logs/`。

## 连接资料来源 {#connect-your-sources}

在个人模式下，OpenWiki 从你已经使用的工具中读取资料，并整理到本地的 `~/.openwiki/wiki/`。首次配置支持自定义 MCP、本地 Git 仓库、Notion、Gmail、X/Twitter、网页搜索、Hacker News 和 Slack。

导入时，连接器工具会把原始数据和清单写入 `~/.openwiki/connectors/<connector>/raw/`，随后针对各个资料来源运行智能体，利用这些本地文件更新 Wiki。

连接器密钥按环境变量名引用，实际值保存在 `~/.openwiki/.env`。

> [!WARNING]
>
> 连接器配置文件绝不能包含密钥原文。

### 内置资料来源 {#built-in-sources}

| 来源 | 凭据 | 行为 |
| --- | --- | --- |
| `custom-mcp` | 默认无需凭据 | 连接已配置的 HTTP 或 stdio MCP 服务器，只允许明确标为安全的只读工具。 |
| `git-repo` | 本地路径 | 读取已配置的本地仓库路径，写入精简的清单。 |
| `x` | OAuth 用户上下文凭据 | 通过 X API 读取主页时间线、用户帖子、提及、书签以及列表帖子。 |
| `notion` | Notion OAuth（托管 MCP） | 通过 Notion OAuth 认证，不需粘贴 Notion 令牌。 |
| `google` | Gmail OAuth | 执行 `openwiki auth gmail` 后，通过 Gmail API 获取近期邮件。 |
| `web-search` | `TAVILY_API_KEY` | 通过 LangChain 调用 Tavily。 |
| `hackernews` | 无 | 使用公开的 Hacker News 信息流和搜索 API。 |
| `slack` | Slack 应用客户端凭据及 OAuth | OAuth 需要设置 HTTPS 回调地址，见 [Slack OAuth](#slack-oauth)。 |

同一种来源可以配置多次。例如一组网页搜索用于 AI 研究，另一组用于 NBA 新闻。OpenWiki 会将它们保存为 `web-search-1` 和 `web-search-2` 等独立实例。

### 连接资料来源 {#connect-a-source}

需要凭据的来源须先认证，再导入。Hacker News 和自定义 MCP 等来源默认不需要认证；网页搜索需要在 `~/.openwiki/.env` 中设置 `TAVILY_API_KEY`。

**1. 为提供商认证**

需要 OAuth 的提供商会在本地浏览器中完成认证。OpenWiki 将返回的令牌保存到 `~/.openwiki/.env` 中，尽可能创建连接器配置，对于基于 MCP 的提供商还会发现 MCP 工具：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki auth notion
openwiki auth gmail
openwiki auth x
openwiki auth slack
```

- Slack 和 Gmail 要求应用客户端凭据已经设置在 `~/.openwiki/.env` 中。
- Notion 为托管 MCP 使用动态客户端注册。
- X 使用带 PKCE 的 OAuth 2.0。
- 执行 `openwiki auth gmail` 后，Google 连接器可以直接导入 Gmail，无需配置 MCP 传输。

在重试时可使用以下高级命令：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki auth configure <provider>
openwiki auth tools <provider>
```

**2. 导入资料来源**

将原始数据拉取到 `~/.openwiki/connectors/`，再整理成个人 Wiki 的更新：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki ingest all
openwiki ingest web-search
openwiki ingest web-search-2
```

配置好资料来源后，你也可以在聊天中要求刷新，或执行 `openwiki personal --update`。

### Slack OAuth {#slack-oauth}

Slack OAuth 可能需要 HTTPS 重定向 URL：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki ngrok start
# or with a fixed domain:
openwiki ngrok start https://your-domain.ngrok.app
```

OpenWiki 会保存 `OPENWIKI_HTTPS_OAUTH_REDIRECT_URI`，并打印需要在 Slack 中登记的回调 URL。X/Twitter 和 Gmail 认证忽略此 HTTPS 覆盖设置，默认仍使用本地回调 `http://127.0.0.1:53682/callback`。

### 凭据存储 {#credential-storage}

OpenWiki 在以下位置保存密钥：

- 目录：`~/.openwiki`（权限 `0o700`）
- 文件：`~/.openwiki/.env`（权限 `0o600`）

常见的连接器密钥包括 Gmail、Notion、Slack 和 X 的 OAuth 令牌，以及用于网络搜索的 `TAVILY_API_KEY`。可选的 OAuth 回调设置：

- `OPENWIKI_OAUTH_CALLBACK_PORT`：本地回调端口
- `OPENWIKI_HTTPS_OAUTH_REDIRECT_URI`：Slack HTTPS 回调 URL

模型提供商凭据见[模型提供商](/oss/openwiki/providers)。

## 管理运行计划 {#manage-schedules}

在 macOS 上，使用以下命令管理连接器的定时任务：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki cron list
openwiki cron pause <source|all>
openwiki cron resume <source|all>
openwiki cron delete <source|all>
```

`cron delete` 从 `~/.openwiki/onboarding.json` 删除某个来源保存的运行计划，并卸载其 LaunchAgent，不会删除认证、连接器配置、原始数据或 Wiki 内容。

## 另请参阅 {#see-also}

- [代码模式](/oss/openwiki/code-mode)
- [CLI 命令参考](/oss/openwiki/cli-reference)
- [自定义 OpenWiki](/oss/openwiki/customize)

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/openwiki/personal-mode.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
