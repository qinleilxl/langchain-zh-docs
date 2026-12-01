---
title: "Quickstart"
titleZh: "快速开始"
source: "https://docs.langchain.com/oss/python/deepagents/quickstart"
descriptionZh: "几分钟内构建第一个深度智能体。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 快速开始

> 几分钟内构建第一个深度智能体。

本指南将引导你使用 Deep Agents SDK 创建第一个深度智能体。SDK 提供最大的灵活性，让你自行托管智能体，或运行自定义 [Agent Server](https://docs.langchain.com/langsmith/deployment.md)。如果希望在无需管理基础设施的情况下运行生产智能体，请参阅 [Managed Deep Agents 快速开始](https://docs.langchain.com/langsmith/python/managed-deep-agents-quickstart.md)。

你将构建一个能开展研究并撰写报告的研究智能体。

> [accordion] 构建 Deep Agents 研究智能体
>
> 遵循 Deep Agents 快速开始，在当前工作目录中构建一个 Deep Agents 研究智能体。
>
> **第 1 步：阅读指南**
>
> 判断当前项目使用 Python 还是 TypeScript/JavaScript。读取并遵循对应页面，软件包名称、模型标识、搜索工具配置和代码均以该页面为准：
>
> * Python：[https://docs.langchain.com/oss/python/deepagents/quickstart.md](https://docs.langchain.com/oss/python/deepagents/quickstart.md)
> * TypeScript：[https://docs.langchain.com/oss/javascript/deepagents/quickstart.md](https://docs.langchain.com/oss/javascript/deepagents/quickstart.md)
>
> **第 2 步：安装依赖**
>
> 使用项目现有的包管理器安装 `deepagents`（TypeScript 项目还需安装 `langchain` 和 `@langchain/core`）。只有在用户不使用 Google、OpenAI 或 Anthropic 的内置搜索工具时，才添加 Tavily。
>
> **第 3 步：配置模型凭据**
>
> 检查是否有受支持的提供商 API 密钥，例如 `GOOGLE_API_KEY`、`OPENAI_API_KEY` 或 `ANTHROPIC_API_KEY`。如果没有，请询问用户希望使用哪家提供商，然后暂停并等待用户创建密钥，在 Shell 或 `.env` 文件中设置。不要编造密钥、把密钥写死在代码中，或将密钥提交到仓库。如果需要 Tavily，请让用户用同样的方式设置 `TAVILY_API_KEY`。
>
> **第 4 步：实现研究智能体**
>
> 按快速开始的顺序操作：
>
> 1. 创建网络搜索工具。如果所选模型支持提供商内置搜索，请优先使用；否则使用 Tavily。
> 2. 调用 `create_deep_agent`，传入搜索工具、指南中 `provider:model` 格式的标识（或已初始化的模型），以及页面给出的研究系统提示词。
> 3. 如果要启用可选的 LangSmith 追踪，请按照 [https://docs.langchain.com/langsmith/create-an-agent](https://docs.langchain.com/langsmith/create-an-agent.md) 在基于智能体的工作区注册一个智能体。请用户自行设置 `LANGSMITH_AGENT_ID`、`LANGSMITH_AGENT_ENVIRONMENT`、`LANGSMITH_TRACING=true` 和 `LANGSMITH_API_KEY`。
> 4. 用指南中的示例研究问题运行智能体，并打印最终答复。
>
> **规则**
>
> * 只处理本篇 SDK 自行托管快速开始涵盖的内容。不要添加 Managed Deep Agents 部署、评估或无关框架。如果用户希望走托管路线，请让他们参阅 Managed Deep Agents 快速开始。
> * 如能使用提供商内置网页搜索，请优先使用；只有必要时才使用 Tavily。
> * 如果不清楚密钥、提供商选择或项目约定，请询问用户，不要猜测。

> [!TIP]
>
> **在用 AI 编码助手吗？**
>
> * 安装 [LangChain 文档 MCP 服务器](https://docs.langchain.com/use-these-docs.md)，让你的智能体能查阅最新的 LangChain 文档和示例。
>
>   **连接 LangChain 文档 MCP 服务器**
>
>   将两个 LangChain 文档 MCP 服务器连接到我的编码智能体，使其能查阅最新的 LangChain、LangGraph 和 LangSmith 文档与 API 参考。
>
>   要添加的服务器：
>
>   * `docs-langchain`：[https://docs.langchain.com/mcp](https://docs.langchain.com/mcp)
>   * `reference-langchain`：[https://reference.langchain.com/mcp](https://reference.langchain.com/mcp)
>
>   识别我正在使用的智能体或编辑器，例如 Claude Code、Cursor、Codex CLI、Claude Desktop、Deep Agents Code、VS Code、Antigravity 或其他兼容 MCP 的客户端。按照 [https://docs.langchain.com/use-these-docs.md](https://docs.langchain.com/use-these-docs.md) 中对应的方式设置：
>
>   * Claude Code：对每个服务器使用 `claude mcp add --transport http`。默认仅限当前项目；只有我要求全局访问时，才使用 `--scope user`。
>   * Codex CLI：配合每个服务器的 URL 使用 `codex mcp add`。
>   * Cursor、Deep Agents Code、VS Code 或 Antigravity：使用该文档中适用于我的客户端的字段名，将两个服务器条目合并到 MCP 设置 JSON 中。
>   * Claude Desktop：在 Settings（设置）> Connectors（连接器）中添加两个 URL。
>
>   不要编造其他 MCP URL。配置后，确认两个服务器都出现在列表中且能够连接。
> * 安装 [LangChain Skills](https://github.com/langchain-ai/langchain-skills)，让智能体更擅长处理 LangChain 生态的任务。
>
>   **安装 LangChain Skills**
>
>   为我的编码智能体安装 LangChain Skills，让它更擅长处理 LangChain、LangGraph 和 Deep Agents 的任务。
>
>   使用 [https://github.com/langchain-ai/langchain-skills](https://github.com/langchain-ai/langchain-skills) 中的 Agent Skills 安装器：
>
>   ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
>   npx skills add langchain-ai/langchain-skills --skill '*' --yes
>   ```
>
>   如果我要求全局安装，请改用：
>
>   ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
>   npx skills add langchain-ai/langchain-skills --skill '*' --yes --global
>   ```
>
>   识别我使用的智能体或编辑器。如果我使用 Claude Code，而且希望通过插件安装，请按该仓库 README 中的市场安装步骤操作（先 `/plugin marketplace add`，再 `/plugin install`）。不要编造其他技能包名称或安装 URL。安装后，确认智能体可以使用这些技能。

## 前置条件 {#prerequisites}

开始前，请确保你拥有一家模型提供商的 API 密钥，例如 Gemini、Anthropic 或 OpenAI。

> [!NOTE]
>
> Deep Agents 要求模型支持[工具调用](https://docs.langchain.com/oss/python/langchain/models.md#tool-calling)。模型配置方法见[自定义](https://docs.langchain.com/oss/python/deepagents/customization.md#model)。

## 第 1 步：安装依赖 {#step-1-install-dependencies}

> [tab] pip
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install deepagents
> ```

> [tab] uv
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv init
> uv add deepagents
> uv sync
> ```

> [!NOTE]
>
> Google、OpenAI 和 Anthropic 均提供内置网页搜索工具，无需额外的软件包或 API 密钥。如果使用其他提供商，或希望用 [Tavily](https://tavily.com/) 搜索，请额外安装 Tavily 软件包：
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install tavily-python
> ```

## 第 2 步：配置 API 密钥 {#step-2-set-up-your-api-keys}

> [tab] Google
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export GOOGLE_API_KEY="your-api-key"
> ```

> [tab] OpenAI
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export OPENAI_API_KEY="your-api-key"
> ```

> [tab] Anthropic
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export ANTHROPIC_API_KEY="your-api-key"
> ```

> [tab] OpenRouter
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export OPENROUTER_API_KEY="your-api-key"
> export TAVILY_API_KEY="your-tavily-api-key"
> ```

> [tab] Fireworks
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export FIREWORKS_API_KEY="your-api-key"
> export TAVILY_API_KEY="your-tavily-api-key"
> ```

> [tab] Baseten
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export BASETEN_API_KEY="your-api-key"
> export TAVILY_API_KEY="your-tavily-api-key"
> ```

> [tab] Ollama
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # Local: Ollama must be running on your machine
> # Cloud: Set your Ollama API key for hosted inference
> export OLLAMA_API_KEY="your-api-key"
> export TAVILY_API_KEY="your-tavily-api-key"
> ```

> [tab] 其他提供商
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # Set the API key for your provider
> export <PROVIDER>_API_KEY="your-api-key"
> export TAVILY_API_KEY="your-tavily-api-key"
> ```
>
> Deep Agents 与任何 [LangChain 聊天模型](https://docs.langchain.com/oss/python/deepagents/models.md#supported-models)兼容。请为你选择的提供商设置 API 密钥。

> [!TIP]
>
> 使用 LangSmith [LLM Gateway](https://docs.langchain.com/langsmith/llm-gateway.md) 时，发往模型提供商的流量会经由 LangSmith 转发。请改用网关密钥作为 API 密钥。

## 第 3 步：创建搜索工具 {#step-3-create-a-search-tool}

Google、OpenAI 和 Anthropic 提供在服务端运行的内置网页搜索工具，无需额外的软件包或 API 密钥。将提供商的工具字典直接传给 `create_deep_agent` 即可。

> [tab] 提供商内置搜索（推荐）
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> # Google's built-in search — no extra install or API key needed
> internet_search = {"google_search": {}}
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> # OpenAI's built-in web search — no extra install or API key needed
> internet_search = {"type": "web_search"}
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> # Anthropic's built-in web search — no extra install or API key needed
> internet_search = {"type": "web_search_20260209", "name": "web_search"}
> ```

> [tab] Tavily（适用于任何提供商）
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from typing import Literal
>
> from tavily import TavilyClient
> from deepagents import create_deep_agent
>
> tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])
>
>
> def internet_search(
>     query: str,
>     max_results: int = 5,
>     topic: Literal["general", "news", "finance"] = "general",
>     include_raw_content: bool = False,
> ):
>     """Run a web search"""
>     return tavily_client.search(
>         query,
>         max_results=max_results,
>         include_raw_content=include_raw_content,
>         topic=topic,
>     )
> ```

## 第 4 步：创建深度智能体 {#step-4-create-a-deep-agent}

将搜索工具和模型传给 `create_deep_agent`。模型可以用 `provider:model` 格式的 `model` 字符串指定，也可以传入[已初始化的模型实例](https://docs.langchain.com/oss/python/deepagents/models.md#configure-model-parameters)。所有提供商见[支持的模型](https://docs.langchain.com/oss/python/deepagents/models.md#supported-models)，经过测试的推荐见[建议使用的模型](https://docs.langchain.com/oss/python/deepagents/models.md#suggested-models)。

> [tab] Google
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # System prompt to steer the agent to be an expert researcher
> research_instructions = """You are an expert researcher. Your job is to conduct thorough research and then write a polished report.
>
> You have access to an internet search tool as your primary means of gathering information.
>
> ## `internet_search`
>
> Use this to run an internet search for a given query. You can specify the max number of results to return, the topic, and whether raw content should be included.
> """
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     tools=[internet_search],
>     system_prompt=research_instructions,
> )
> ```

> [tab] OpenAI
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # System prompt to steer the agent to be an expert researcher
> research_instructions = """You are an expert researcher. Your job is to conduct thorough research and then write a polished report.
>
> You have access to an internet search tool as your primary means of gathering information.
>
> ## `internet_search`
>
> Use this to run an internet search for a given query. You can specify the max number of results to return, the topic, and whether raw content should be included.
> """
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     tools=[internet_search],
>     system_prompt=research_instructions,
> )
> ```

> [tab] Anthropic
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # System prompt to steer the agent to be an expert researcher
> research_instructions = """You are an expert researcher. Your job is to conduct thorough research and then write a polished report.
>
> You have access to an internet search tool as your primary means of gathering information.
>
> ## `internet_search`
>
> Use this to run an internet search for a given query. You can specify the max number of results to return, the topic, and whether raw content should be included.
> """
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     tools=[internet_search],
>     system_prompt=research_instructions,
> )
> ```

> [tab] OpenRouter
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # System prompt to steer the agent to be an expert researcher
> research_instructions = """You are an expert researcher. Your job is to conduct thorough research and then write a polished report.
>
> You have access to an internet search tool as your primary means of gathering information.
>
> ## `internet_search`
>
> Use this to run an internet search for a given query. You can specify the max number of results to return, the topic, and whether raw content should be included.
> """
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     tools=[internet_search],
>     system_prompt=research_instructions,
> )
> ```

> [tab] Fireworks
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # System prompt to steer the agent to be an expert researcher
> research_instructions = """You are an expert researcher. Your job is to conduct thorough research and then write a polished report.
>
> You have access to an internet search tool as your primary means of gathering information.
>
> ## `internet_search`
>
> Use this to run an internet search for a given query. You can specify the max number of results to return, the topic, and whether raw content should be included.
> """
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     tools=[internet_search],
>     system_prompt=research_instructions,
> )
> ```

> [tab] Baseten
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # System prompt to steer the agent to be an expert researcher
> research_instructions = """You are an expert researcher. Your job is to conduct thorough research and then write a polished report.
>
> You have access to an internet search tool as your primary means of gathering information.
>
> ## `internet_search`
>
> Use this to run an internet search for a given query. You can specify the max number of results to return, the topic, and whether raw content should be included.
> """
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     tools=[internet_search],
>     system_prompt=research_instructions,
> )
> ```

> [tab] Ollama
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # System prompt to steer the agent to be an expert researcher
> research_instructions = """You are an expert researcher. Your job is to conduct thorough research and then write a polished report.
>
> You have access to an internet search tool as your primary means of gathering information.
>
> ## `internet_search`
>
> Use this to run an internet search for a given query. You can specify the max number of results to return, the topic, and whether raw content should be included.
> """
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     tools=[internet_search],
>     system_prompt=research_instructions,
> )
> ```

## 第 5 步：设置 LangSmith 追踪 {#step-5-set-up-langsmith-tracing}

> [!NOTE]
>
> 在[基于智能体的工作区](https://docs.langchain.com/langsmith/agent-registry.md)中，发送追踪数据前只需[创建一次智能体](https://docs.langchain.com/langsmith/create-an-agent.md)。通过[智能体寻址](https://docs.langchain.com/langsmith/log-traces-to-agent.md)选择标识和环境。若某个集成要求设置 `project_name`，使用所选环境的 [`tracer_session_name`](https://docs.langchain.com/langsmith/create-an-agent#use-an-environment-project) 作为兼容值。

[LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-deepagents-quickstart) 让你看到智能体的执行过程，包括工具调用、子智能体委派和 LLM 回复。

在 [smith.langchain.com](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-deepagents-quickstart) 注册、创建 API 密钥，并设置以下环境变量：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_AGENT_ID="<your-agent-id>"
export LANGSMITH_AGENT_ENVIRONMENT="local"
export LANGSMITH_TRACING=true
export LANGSMITH_API_KEY="your-langsmith-api-key"
```

## 第 6 步：运行智能体 {#step-6-run-the-agent}

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
result = agent.invoke({"messages": [{"role": "user", "content": "What is langgraph?"}]})

# Print the agent's response
print(result["messages"][-1].content)
```

## 工作原理 {#how-does-it-work}

深度智能体会自动执行以下操作：

1. **开展研究**：调用 `internet_search` 工具收集信息。
2. **管理上下文**：用文件系统工具（[`write_file`](https://docs.langchain.com/oss/python/deepagents/overview#virtual-filesystem-access)、[`read_file`](https://docs.langchain.com/oss/python/deepagents/overview#virtual-filesystem-access)）转存大型搜索结果。
3. **派生子智能体**：按需将复杂子任务委派给专用子智能体。
4. **汇总报告**：整理研究发现，生成连贯的答复。

如需用 `write_todos` 添加结构化任务规划，请启用 [`TodoListMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware)。参见[任务规划](https://docs.langchain.com/oss/python/deepagents/overview.md#task-planning)。

## 示例 {#examples}

如需了解可以用 Deep Agents 构建哪些智能体及采用哪些模式，请参阅[示例](https://github.com/langchain-ai/deepagents/tree/main/examples)。

## 流式传输 {#streaming}

Deep Agents 通过 LangGraph 内置[流式传输](https://docs.langchain.com/oss/python/langchain/event-streaming.md)支持，在智能体执行时实时推送更新。
你可以逐步观察输出，查看和调试主智能体与子智能体的工作，包括工具调用、工具结果和 LLM 回复。

## 后续步骤 {#next-steps}

你已构建第一个深度智能体。接下来可以：

* **自定义智能体**：了解[自定义选项](https://docs.langchain.com/oss/python/deepagents/customization.md)，包括自定义系统提示词、工具和子智能体。
* **添加长期记忆**：启用跨对话的[持久记忆](https://docs.langchain.com/oss/python/deepagents/memory.md)。
* **部署到生产环境**：使用 [Managed Deep Agents](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md) 在 LangSmith 中创建、运行和管理深度智能体。
* **测试和评估**：使用 [LangSmith 评估](https://docs.langchain.com/langsmith/evaluation-quickstart.md)运行自动化测试，对照数据集衡量智能体表现。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/quickstart.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
