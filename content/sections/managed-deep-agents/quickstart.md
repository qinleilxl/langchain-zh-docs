---
title: "Managed Deep Agents quickstart"
titleZh: "Managed Deep Agents 快速开始"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-quickstart"
descriptionZh: "使用 mda CLI 创建并部署第一个托管版 Deep Agents 智能体。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# Managed Deep Agents 快速开始

> 使用 mda CLI 创建并部署第一个托管版 Deep Agents 智能体。

创建并部署第一个托管智能体：搭建项目骨架，配置模型和指令，添加搜索，在 [LangSmith Studio](https://docs.langchain.com/langsmith/studio.md) 中测试，然后使用 [`mda` CLI](https://docs.langchain.com/langsmith/python/managed-deep-agents-cli) 部署。Managed Deep Agents 提供 [Deep Agents 智能体框架](https://docs.langchain.com/oss/python/deepagents/overview.md)和托管运行时。

完成本篇后，可以在同一个项目上跟随[教程](https://docs.langchain.com/langsmith/python/managed-deep-agents-tutorial.md)添加持久记忆和每日运行计划。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

## 前置条件 {#prerequisites}

跟着本文操作，你需要：

* Python 和 `uv`。

* 你所选模型提供商的 API 密钥。

## 添加 `managed-deep-agents` 技能 {#add-the-managed-deep-agents-skill}

[`managed-deep-agents` 技能](https://github.com/langchain-ai/langchain-skills/blob/main/config/skills/managed-deep-agents/SKILL.md)指导编码智能体使用 `mda` CLI 构建、测试和部署托管智能体。运行以下命令，将它添加到当前项目：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npx skills add langchain-ai/langchain-skills --skill managed-deep-agents --yes
```

你也可以将以下提示词粘贴到自己的编码智能体：

> [accordion] 使用快速开始构建托管智能体
>
> 按照 Managed Deep Agents 快速开始，在当前工作目录中创建并部署托管智能体。
>
> **第 1 步：阅读指南**
>
> 请读取并遵循 [https://docs.langchain.com/langsmith/managed-deep-agents-quickstart.md](https://docs.langchain.com/langsmith/managed-deep-agents-quickstart.md)，以它为准确定 CLI 命令、项目结构和部署步骤。优先采用与当前项目语言匹配的 Python 或 TypeScript 版本。
>
> **第 2 步：安装技能**
>
> 如果尚未安装 `managed-deep-agents` 技能，请这样安装：
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npx skills add langchain-ai/langchain-skills --skill managed-deep-agents --yes
> ```
>
> 安装完成后，后续工作都使用该技能。
>
> **第 3 步：检查前置条件和密钥**
>
> 确认用户有 LangSmith 访问权限，并持有必要的模型或搜索凭据。如果缺少必需的 API 密钥，请让用户在 Shell 或 `.env` 文件中设置，然后等待。不要编造密钥、把密钥写死在代码中，或将密钥提交到仓库。
>
> **第 4 步：初始化、配置、测试和部署**
>
> 依次跟随快速开始：使用 `mda` 初始化项目，配置模型和指令，按页面说明添加搜索，在 LangSmith Studio 中测试，然后使用 `mda` CLI 部署。如果涉及只能由用户在 LangSmith 界面中完成的操作或凭据配置，请暂停并询问用户。
>
> **规则**
>
> * 只做本快速开始范围内的工作。除非指南要求，不要引入无关产品，也不要改动生成的项目结构。
> * 优先使用 `mda` CLI 和 `managed-deep-agents` 技能，不要自行设计新的部署流程。
> * 如果不清楚具体密钥、套餐限制或界面操作，请询问用户，不要猜测。

## 创建并部署智能体 {#create-and-deploy-an-agent}

<Steps>
<Step title="建立项目">
<a id="set-up-the-project"></a>

创建一个项目并进入它的目录：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uvx --from managed-deepagents mda init research-assistant
cd research-assistant
```

智能体的项目骨架已经准备好了。

</Step>
<Step title="添加密钥">
<a id="add-keys"></a>

在 `.env` 中添加模型提供商的 API 密钥：

```text .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENAI_API_KEY=<OPENAI_API_KEY>
# ANTHROPIC_API_KEY=<ANTHROPIC_API_KEY>
# GOOGLE_API_KEY=<GOOGLE_API_KEY>
# AZURE_AI_OPENAI_ENDPOINT=https://<resource>.services.ai.azure.com/openai/v1
# AZURE_OPENAI_API_KEY=<AZURE_OPENAI_API_KEY>
# AZURE_OPENAI_DEPLOYMENT_NAME=<AZURE_OPENAI_DEPLOYMENT_NAME>
```

本快速开始默认使用 OpenAI。若使用 Google、Anthropic 或 Microsoft Foundry，请设置对应的值。`mda deploy` 会将提供商密钥加到部署配置中。你也可以使用[其他任何聊天模型提供商](https://docs.langchain.com/oss/python/integrations/chat.md)。

> [!WARNING]
>
> 不要将 `.env` 文件提交到版本控制系统。它包含敏感凭据。

</Step>
<Step title="设置 LangSmith">
<a id="set-up-langsmith"></a>

Managed Deep Agents 在 LangSmith 上运行。LangSmith API 密钥用于验证 `mda dev` 的本地开发权限和 `mda deploy` 的部署权限，也用于在 [LangSmith Studio](https://docs.langchain.com/langsmith/studio.md) 中打开智能体，与它对话并检查追踪记录。

如果还没有账号，请[注册 LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=langsmith-managed-deep-agents-quickstart)。

要创建 LangSmith API 密钥，请打开[设置](https://smith.langchain.com/settings)，进入 **API Keys**，并单击 **Create API Key**。更多信息见[创建账号和 API 密钥](https://docs.langchain.com/langsmith/create-account-api-key.md)。

如果使用 [BYOC](https://docs.langchain.com/langsmith/byoc.md)，请登录自己的数据平面并在那里创建密钥。同时将 `LANGSMITH_ENDPOINT` 设置为该数据平面的 API URL。参见[选择 BYOC 数据平面](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md#select-a-byoc-data-plane)。

将 LangSmith API 密钥添加到 `.env`：

```text .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
LANGSMITH_API_KEY=<LANGSMITH_API_KEY>
```

</Step>
<Step title="编辑指令">
<a id="edit-the-instructions"></a>

打开 `instructions.md`，描述智能体应如何做事：

```markdown instructions.md theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Research assistant

You are a careful research assistant. Use internet search to find sources,
keep notes, and return concise answers with citations.
```

部署时，Managed Deep Agents 会将这些指令同步到 [LangSmith Context Hub](https://docs.langchain.com/langsmith/python/managed-deep-agents-context-hub.md)，之后可在那里更新，无需重新部署智能体。

</Step>
<Step title="配置模型和搜索工具">
<a id="configure-model-and-search"></a>

接下来设置模型和内置网页搜索工具。Google、OpenAI、Anthropic 和 Microsoft Foundry 提供在服务端运行的搜索，无需单独安装搜索包或配置搜索 API 密钥。请传入与你的模型匹配的提供商工具字典：

打开 `agent.py`：

> [tab] OpenAI
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from managed_deepagents import define_deep_agent
>
> # OpenAI's built-in web search — no extra install or API key needed
> agent = define_deep_agent(
>     name="research-assistant",
>     model="openai:gpt-6.1-sol",
>     tools=[{"type": "web_search"}],
> )
> ```

> [tab] Google
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from managed_deepagents import define_deep_agent
>
> # Google's built-in search — no extra install or API key needed
> agent = define_deep_agent(
>     name="research-assistant",
>     model="google_genai:gemini-4-hydrogen",
>     tools=[{"google_search": {}}],
> )
> ```

> [tab] Anthropic
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from managed_deepagents import define_deep_agent
>
> # Anthropic's built-in web search — no extra install or API key needed
> agent = define_deep_agent(
>     name="research-assistant",
>     model="anthropic:claude-sonnet-4-6",
>     tools=[{"type": "web_search_20260209", "name": "web_search"}],
> )
> ```

> [tab] Microsoft Foundry
>
> ```python Microsoft Foundry theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # Install the required dependency: uv add langchain-azure-ai
> import os
>
> from langchain_azure_ai.chat_models import AzureAIOpenAIApiChatModel
> from managed_deepagents import define_deep_agent
>
> model = AzureAIOpenAIApiChatModel(
>     endpoint=os.environ["AZURE_AI_OPENAI_ENDPOINT"],
>     credential=os.environ["AZURE_OPENAI_API_KEY"],
>     model=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"],
> )
>
> agent = define_deep_agent(
>     name="research-assistant",
>     model=model,
>     tools=[{"type": "web_search"}],
> )
> ```

智能体名称同时也是默认部署名称。模型概念和提供商选项见[模型](https://docs.langchain.com/oss/python/langchain/models.md)。

> [accordion] 使用其他提供商？
>
> 你可以改用 Tavily 搜索工具。将密钥保存到一个[连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)中，这样它会存放在 LangSmith 工作区，而不是项目里。
>
> 本节使用的连接标识为 `research-tavily`。运行 `mda dev` 时，智能体拥有的连接从 `MDA_DEV_<SLUG>` 读取凭据。请将 [Tavily API 密钥](https://app.tavily.com)作为 `MDA_DEV_RESEARCH_TAVILY` 添加到 `.env`：
>
> ```text .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> MDA_DEV_RESEARCH_TAVILY=<TAVILY_API_KEY>
> ```
>
> 安装 Tavily 客户端：
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add tavily-python
> ```
>
> 创建自定义的 `internet_search` 工具。`connections.get(...)` 会在运行时解析密钥，因此本地与部署环境可以使用同一份工具代码：
>
> ```python tools/search.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import Literal
>
> from langchain.tools import tool
> from managed_deepagents import connections
> from tavily import AsyncTavilyClient
>
>
> @tool
> async def internet_search(
>     query: str,
>     max_results: int = 5,
>     topic: Literal["general", "news", "finance"] = "general",
> ) -> dict:
>     """Search the internet for relevant sources."""
>     api_key = await connections.get("research-tavily", {"type": "agent"})
>     tavily_client = AsyncTavilyClient(api_key=api_key)
>     return await tavily_client.search(
>         query,
>         max_results=max_results,
>         topic=topic,
>     )
> ```
>
> 导入工具并将它加入智能体：
>
> ```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from managed_deepagents import define_deep_agent
>
> from tools.search import internet_search
>
> agent = define_deep_agent(
>     name="research-assistant",
>     model="openai:gpt-6.1-sol",
>     tools=[internet_search],
> )
> ```
>
> 在下一步部署智能体后，创建由智能体持有的连接。这类凭据属于具体部署，所以要在第一次部署成功后执行以下命令：
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv run mda connections create research-tavily --secret-from-env MDA_DEV_RESEARCH_TAVILY
> ```
>
> 后续轮换凭据时，新值会在下一次运行时生效，无需重新部署。更多自定义工具示例见[自定义工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)。其他创建模式与按调用者区分的凭据，参见[管理连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)。

</Step>
<Step title="在本地运行">
<a id="run-locally"></a>

安装项目依赖并启动智能体：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv sync
uv run mda dev
```

`mda dev` 会从 `.env` 加载 API 密钥，启动本地 Agent Server，并在 LangSmith Studio 中打开智能体。

在 Studio 中发送：

```txt wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
What were the main announcements from the latest LangChain release?
```

你应该看到智能体先调用网页搜索工具，再返回带有来源引用的简明回答。如果追踪记录里没有出现搜索调用，请确认提供商工具字典与你在 `agent.py` 或 `agent.ts` 中设置的模型一致。

在[基于智能体的工作区](https://docs.langchain.com/langsmith/agent-registry.md)中，注册智能体之前发送追踪记录会报错。详见[追踪本地运行](https://docs.langchain.com/langsmith/python/managed-deep-agents-local-development.md#trace-local-runs)。

</Step>
<Step title="部署智能体">
<a id="deploy-the-agent"></a>

使用 [BYOC](https://docs.langchain.com/langsmith/byoc.md) 时，请为本步骤的每条命令添加 `--push-to <image-repository>`。BYOC 数据平面使用你管理的镜像仓库中的镜像部署。

运行以下命令部署项目：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda deploy
```

Managed Deep Agents 会将项目打包，并作为托管部署运行在 [LangSmith Agent Server](https://docs.langchain.com/langsmith/agent-server.md) 上。部署完成后，CLI 会输出部署控制台的 URL。

打开该 URL，确认部署已就绪。发送上一步的同一个研究问题，确认托管智能体调用了搜索工具并返回答案。部署选项和凭据处理见[部署托管智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md)。运行后需要检查执行过程时，可使用 [LangSmith 可观测性](https://docs.langchain.com/langsmith/observability-quickstart.md)。

</Step>
</Steps>

## 后续步骤 {#next-steps}

<CardGroup cols={2}>
<Card title="教程" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-tutorial.md" icon="book" rich>
添加自定义 Tavily 搜索工具、持久记忆和每日运行计划。
</Card>
<Card title="设计智能体模板" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-design-agent.md" icon="palette" rich>
直接部署 LangChain 的开源设计智能体，无需从头搭建项目骨架。
</Card>
<Card title="付费媒体智能体模板" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-paid-media-agent.md" icon="chart-bar" rich>
部署 LangChain 的开源付费媒体智能体，在 Slack 中分析营销活动。
</Card>
<Card title="自定义工具" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md" icon="tool" rich>
将项目中编写的 LangChain 工具添加到智能体。
</Card>
<Card title="连接" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md" icon="key" rich>
以智能体或调用者的身份向外部服务进行身份验证。
</Card>
</CardGroup>

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-quickstart.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
