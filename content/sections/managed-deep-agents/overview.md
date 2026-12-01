---
title: "Managed Deep Agents"
titleZh: "托管版 Deep Agents"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-overview"
descriptionZh: "将智能体定义为一个文件目录，由 LangSmith 运行智能体框架及运行时。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 托管版 Deep Agents

> 将智能体定义为一个文件目录，由 LangSmith 运行智能体框架及运行时。

Managed Deep Agents（MDA）让你轻松构建和部署生产环境中的智能体。你只需定义智能体要做什么，运行则由 MDA 负责。不用维护服务器，也不用自己拼接基础设施。

> [!NOTE]
>
> Managed Deep Agents 已在 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和 [自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md) 上开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

智能体如何工作，由你定义：它遵循哪些指令、能调用哪些工具、有哪些技能，以及由哪个模型驱动。MDA 提供底层基础设施：

* **Deep Agents 智能体框架**：执行规划、调用工具、管理文件系统和委派子智能体的智能体循环。参见 [Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview.md)。
* **托管运行时**：所有部署都运行在 [LangSmith Agent Server](https://docs.langchain.com/langsmith/agent-server-overview.md) 上。你无需自行管理服务器，即可使用 Agent Server API、线程、运行、流式传输和 [MCP 端点](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-endpoint.md)。

![智能体定义运行在 Deep Agents 框架内，外围由托管 Agent Server、消息渠道、记忆、沙盒、定时计划和连接提供支持。](https://mintcdn.com/langchain-5e9cc07a/WPyMZQ4QJL4KarWB/images/managed-deep-agents-overview-light.png?fit=max\&auto=format\&n=WPyMZQ4QJL4KarWB\&q=85\&s=823ce5f1f80a9653308d03cbf5c2e583)

## 智能体示例 {#example-agent}

托管智能体由一个项目目录构成，其中包含定义智能体行为的业务逻辑：

> [tab] 模型和配置
>
> ```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from managed_deepagents import define_deep_agent
>
> from middleware.audit import log_tool_calls
> from tools.search import internet_search
>
> agent = define_deep_agent(
>     name="research-assistant",
>     model="openai:gpt-6.1-sol",
>     tools=[internet_search],
>     middleware=[log_tool_calls],
> )
> ```

> [tab] 指令
>
> ```markdown instructions.md theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # Assistant
>
> You are a helpful assistant.
> ```

> [tab] 技能
>
> ```markdown skills/research/SKILL.md theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> ---
> name: research
> description: Gather and synthesize context before answering complex questions.
> ---
>
> # Research
>
> Use this skill when a task needs more than a direct answer.
>
> 1. Identify what information is missing.
> 2. Search LangChain docs when the question is about LangChain, LangGraph, or LangSmith.
> 3. Summarize findings before responding to the user.
> ```

> [tab] 工具
>
> ```python tools/search.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.tools import tool
>
>
> @tool(parse_docstring=True)
> def internet_search(query: str) -> str:
>     """Search the internet for relevant sources.
>
>     Args:
>         query: The search query.
>     """
>     return f"Results for: {query}"
> ```

> [tab] 中间件
>
> ```python middleware/audit.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from collections.abc import Awaitable, Callable
>
> from langchain.agents.middleware import wrap_tool_call
> from langchain.messages import ToolMessage
> from langchain.tools.tool_node import ToolCallRequest
> from langgraph.types import Command
>
>
> @wrap_tool_call
> async def log_tool_calls(
>     request: ToolCallRequest,
>     handler: Callable[[ToolCallRequest], Awaitable[ToolMessage | Command]],
> ) -> ToolMessage | Command:
>     print(f"Calling tool: {request.tool_call['name']}")
>     result = await handler(request)
>     print(f"Finished tool: {request.tool_call['name']}")
>     return result
> ```

> [tab] MCP 连接器
>
> ```python tools/mcp.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from managed_deepagents import define_mcp
>
> mcp = define_mcp(
>     servers={
>         "langchainDocs": {
>             "transport": "http",
>             "url": "https://docs.langchain.com/mcp",
>             "include_tools": ["search_docs_by_lang_chain"],
>         },
>     },
> )
> ```

用 `mda` CLI 上传这个文件夹后，智能体会自动在 LangSmith 托管基础设施上运行。
你编写业务逻辑，Managed Deep Agents 则提供智能体框架和生产基础设施。

如需开始，请参阅 [Managed Deep Agents 快速开始](https://docs.langchain.com/langsmith/python/managed-deep-agents-quickstart.md)。

## 核心能力 {#core-capabilities}

智能体的各项功能分别对应一个文件或目录。按需添加：

| 能力 | 路径 | 说明 |
| - | - | - |
| [模型和配置](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition.md) | `agent.py` | 模型和主要选项。必需。 |
| [指令](https://docs.langchain.com/langsmith/python/managed-deep-agents-instructions.md) | `instructions.md` | 定义智能体行为的系统提示词。 |
| [技能](https://docs.langchain.com/langsmith/python/managed-deep-agents-skills.md) | `skills/` | 面向特定任务的操作手册，智能体在相关任务中按需加载。 |
| [工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md) | `tools/` | 智能体可调用的函数，用来执行业务逻辑或访问外部服务。 |
| [MCP 连接器](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors.md) | `tools/mcp.py` | 为智能体提供工具的远程 MCP 服务器。 |
| [中间件](https://docs.langchain.com/langsmith/python/managed-deep-agents-middleware.md) | `middleware/` | 在模型和工具调用前后运行的自定义逻辑。 |
| [沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md) | `sandbox/` | 用于执行智能体生成代码的隔离文件系统和 Shell。 |
| [记忆](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md) | `memory.py` | 跨线程保留的偏好和知识。 |
| [身份](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md) | `identity.py` | 面向多用户部署，为每位调用者隔离私有线程、记忆和凭据。 |
| [消息渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels.md) | `channels/` | 对接 Slack 等消息服务，接收请求以启动运行并返回响应。 |
| [定时计划](https://docs.langchain.com/langsmith/python/managed-deep-agents-schedules.md) | `schedules/` | 由系统托管的 Cron 计划，定期运行智能体。 |
| [评估](https://docs.langchain.com/langsmith/python/managed-deep-agents-evals.md) | `evals/` | 用于测试智能体的 Harbor 任务。 |

完整目录布局见[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。指令、技能和可选的持久记忆存放在 [Context Hub](https://docs.langchain.com/langsmith/python/managed-deep-agents-context-hub.md)。

## 与 Deep Agents 的关系 {#relationship-to-deep-agents}

Managed Deep Agents 直接运行开源的 [Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview.md) 智能体框架。智能体循环、文件系统工具、子智能体和技能完全相同。无需学习另一套 API，现有智能体也可以继续使用。

Managed Deep Agents 提供智能体外围的运行环境。上述沙盒、持久记忆、消息渠道和定时计划，都可以在项目文件中声明，无需自行搭建和维护服务。[连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)使用 OAuth，让最终用户自行授权自己的账户，你不必逐一配置凭据。LangSmith 将结果托管在 [Agent Server](https://docs.langchain.com/langsmith/agent-server-overview.md) 上。从代码看，差别主要是谁来编译智能体。

* [create\_deep\_agent](https://reference.langchain.com/python/deepagents/graph/create_deep_agent) 返回一个编译后的智能体。你负责运行它，并管理所用的后端、存储、检查点组件和外围服务器。
* `define_deep_agent` 返回一个定义。借助 `mda` CLI，定义会交给托管运行时。运行时提供上述组件、记忆、技能和系统提示词，再通过 [create\_deep\_agent](https://reference.langchain.com/python/deepagents/graph/create_deep_agent) 编译智能体。

因此，`define_deep_agent` 的参数移除了托管运行时负责的部分，并增加一个必填的静态 `name`。每个 `define_*` 函数都遵循这一方式：声明智能体所需的内容，把生命周期交给运行时管理。

如果想运行生产智能体而不自行维护基础设施，可以从 Managed Deep Agents 入手。若希望获得同一个 Deep Agents 框架的最大灵活性，可以用 [Deep Agents SDK](https://docs.langchain.com/oss/python/deepagents/overview.md#self-host-with-the-sdk) 自行托管智能体，或运行自定义的 [Agent Server](https://docs.langchain.com/langsmith/deployment.md)。两者的对照与迁移已有智能体的步骤，见[从 Deep Agents 迁移](https://docs.langchain.com/langsmith/python/managed-deep-agents-migrate.md)。

## 后续步骤 {#next-steps}

<CardGroup cols={2}>
<Card title="快速开始" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-quickstart.md" icon="rocket" rich>
使用 `mda` CLI 创建和部署第一个托管版 Deep Agents 智能体。
</Card>
<Card title="教程" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-tutorial.md" icon="book" rich>
添加自定义搜索工具、持久记忆和每日运行计划。
</Card>
<Card title="设计智能体模板" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-design-agent.md" icon="palette" rich>
将 LangChain 的开源设计智能体部署到 Slack。
</Card>
<Card title="付费媒体智能体模板" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-paid-media-agent.md" icon="chart-bar" rich>
将 LangChain 的开源付费媒体智能体部署到 Slack。
</Card>
<Card title="Agent Server" href="https://docs.langchain.com/langsmith/agent-server-overview.md" icon="server" rich>
了解承载 Managed Deep Agents 部署的运行时。
</Card>
<Card title="MCP 端点" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-endpoint.md" icon="plug" rich>
从 Claude Code 或其他 MCP 客户端将已部署的智能体作为工具调用。
</Card>
</CardGroup>

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-overview.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
