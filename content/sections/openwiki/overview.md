---
title: OpenWiki
titleZh: OpenWiki 概览
source: https://docs.langchain.com/oss/openwiki/overview
status: translated
descriptionZh: 用命令行工具生成和维护 Wiki，为编程智能体提供可复用的知识。
---

# OpenWiki 概览

OpenWiki 是开源命令行工具，用来编写和维护关于代码库或个人知识的 Markdown Wiki。它记录架构、集成、评估和工作流程等细节，作为[编程智能体](/oss/python/deepagents/overview)可反复使用的上下文，避免每次接到任务都要重新摸索整个仓库。

智能体先查看整理过的 Wiki，只有需要更多细节时才检查源代码。这能减少耗时和令牌用量。人也可以直接阅读 Markdown 或使用本地[可视化界面](/oss/openwiki/visualize)，不过这些文档主要面向智能体。

OpenWiki 基于 [Deep Agents](/oss/python/deepagents/overview)，支持使用 [LangSmith](/langsmith/observability-quickstart) 跟踪运行轨迹。

## 开始使用 {#get-started}

安装 CLI，然后为当前仓库生成文档：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npm install -g openwiki
openwiki --init
```

参阅[快速开始](/oss/openwiki/quickstart)，选择模型提供商、生成文档并保持更新。想在编程智能体中运行 OpenWiki，而不单独启动模型会话，可参阅[编程智能体集成](/oss/openwiki/integrations)。想查找现有 Wiki 或把相关仓库组成工作区，可参阅[搜索和链接 Wiki](/oss/openwiki/search-and-link)。

## 模式 {#modes}

OpenWiki 支持两种模式：

| 模式 | 命令 | 输出位置 | 适用场景 |
| --- | --- | --- | --- |
| **代码模式**（默认） | `openwiki` / `openwiki code` | 当前仓库内的 `openwiki/` | 给编程智能体提供仓库上下文和文档 |
| **个人模式** | `openwiki personal` | `~/.openwiki/wiki` | 用已配置的资料来源构建本地个人知识库 |

直接运行 `openwiki --init` 或 `openwiki --update` 会进入代码模式。要初始化或更新个人 Wiki，使用 `openwiki personal --init` 或 `openwiki personal --update`。

## 功能 {#capabilities}

<CardGroup cols={3}>
<Card title="仓库 Wiki" href="/oss/openwiki/code-mode" rich>
在 `openwiki/` 下生成 Markdown，写入 `AGENTS.md` 的指引（已有 `CLAUDE.md` 时也更新其中的指引），让编程智能体找到这些资料。
</Card>
<Card title="编程智能体集成" href="/oss/openwiki/integrations">
在 Codex、Claude Code、OpenCode、Cursor、IBM Bob、Kiro、Oh My Pi、Antigravity 或 Pi 中运行 OpenWiki。
</Card>
<Card title="搜索和链接" href="/oss/openwiki/search-and-link">
通过 MCP 查询 Wiki 页面，把相关仓库的 Wiki 组成工作区。
</Card>
<Card title="个人知识库" href="/oss/openwiki/personal-mode">
以 Git 仓库、自定义 MCP、Gmail、Notion、网页搜索、Hacker News 和 X/Twitter 为来源构建本地 Wiki。
</Card>
<Card title="有据可查的事实声明" href="/oss/openwiki/code-mode#grounded-claims">
把重要事实关联到带版本的源证据，并在证据变化后刷新相应页面。
</Card>
<Card title="自动更新" href="/oss/openwiki/automate-updates">
通过 GitHub Actions、GitLab CI 或 Bitbucket Pipelines 刷新文档；内容发生变化时创建拉取请求。
</Card>
<Card title="模型提供商" href="/oss/openwiki/providers">
开箱即用地接入 OpenAI、Anthropic、Gemini、Bedrock、OpenRouter、GitHub Copilot、IBM Bob 等提供商。
</Card>
<Card title="开放知识格式" href="/oss/openwiki/code-mode#open-knowledge-format">
生成 OKF v0.2 Markdown 文档包，包含前置元数据、索引和相互关联的概念。
</Card>
<Card title="LangSmith 轨迹跟踪" href="/oss/openwiki/quickstart#trace-with-langsmith">
跟踪生成文档时的执行过程。
</Card>
</CardGroup>

## 后续步骤 {#next-steps}

<CardGroup cols={2}>
<Card title="快速开始" href="/oss/openwiki/quickstart">
安装 OpenWiki、配置模型提供商并生成第一个 Wiki。
</Card>
<Card title="CLI 命令参考" href="/oss/openwiki/cli-reference">
查阅命令、参数和连接器子命令。
</Card>
</CardGroup>

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/openwiki/overview.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
