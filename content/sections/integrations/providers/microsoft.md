---
title: "Microsoft integrations"
titleZh: "Microsoft 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/microsoft"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Microsoft。"
---

# Microsoft 集成

浏览 LangChain Python 与 [Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/) 和 [Azure](https://azure.microsoft.com/) 的集成。关于包的选择、Azure 通用配置、记忆、向量存储和托管智能体，请参阅 [Azure AI 集成](/oss/integrations/providers/azure_ai)。


> [!TIP]
>
> **推荐：Microsoft Foundry**
>
> 对于以 [Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/) 为核心的新 LangChain、LangGraph 或 Deep Agents 应用，建议先用 [`langchain-azure-ai`](/oss/integrations/providers/azure_ai)。该包增加了 Foundry 项目端点、Azure 凭据集成、Agent Service、托管、工具、Content Safety、检索及 Azure 可观测性。
>
> 如果需要直接通过 [Azure OpenAI v1 API](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/api-version-lifecycle?tabs=python) 访问模型、在 OpenAI 和 Azure 之间切换同一份代码、使用传统 Azure OpenAI API 版本或文本补全 LLM，或想减少依赖，请使用 `langchain-openai` 包。


## 浏览集成 {#explore-integrations}

<a id="use-models" />

### 对话模型 {#chat-models}

选择一种集成来调用对话模型：

- **Microsoft Foundry（推荐）**：要在 Microsoft Foundry 中调用模型，使用 `langchain-azure-ai` 的 `AzureAIOpenAIApiChatModel`。它负责解析项目端点并使用 Azure 凭据完成 Microsoft Entra ID 身份验证。
- **Azure OpenAI**：直接调用 v1 API，或在 OpenAI 和 Azure 之间复用代码时，使用 `langchain-openai` 的 `ChatOpenAI`。要使用按日期区分的传统 Azure OpenAI API 版本，请使用 `AzureChatOpenAI`。


> [!NOTE]
>
> **Azure 上的 Claude**
>
> Microsoft Foundry 还提供全部 [Anthropic Claude 模型](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-claude)，包括 Opus、Sonnet 和 Haiku。这些模型通过 Anthropic 原生专用端点提供，而不走 Azure OpenAI v1 API。访问 Foundry 项目端点并使用 Microsoft Entra ID 时，优先选用 `langchain-azure-ai` 的 `AzureAIAnthropicChatModel`；也可以将 `langchain-anthropic` 提供的 [`ChatAnthropic`](/oss/integrations/chat/anthropic) 指向你的 Foundry Anthropic 端点。


<CardGroup cols={2}>
<Card title="Microsoft Foundry" href="/oss/integrations/chat/azure_ai" cta="快速入门" icon="message" arrow rich>
用 `langchain-azure-ai` 通过 LangChain 的对话模型接口调用部署在 Microsoft Foundry 中的模型。
</Card>
<Card title="Azure OpenAI (对话模型)" href="/oss/integrations/chat/azure_chat_openai" cta="快速入门" icon="message" arrow rich>
用 `langchain-openai` 通过 LangChain 的对话模型接口调用 Azure OpenAI 模型。
</Card>
</CardGroup>

#### 调用模型 {#call-a-model}

调用已部署在 Foundry 项目中的模型。安装 `langchain-azure-ai`，并设置 `AZURE_AI_PROJECT_ENDPOINT` 和 `AZURE_AI_MODEL_DEPLOYMENT_NAME`。

为当前环境配置 Microsoft Entra ID 身份验证。在 Azure 上使用托管标识；在本地开发时，可以用 `az login` 登录。

```python
import os

from azure.identity import DefaultAzureCredential
from langchain_azure_ai.chat_models import AzureAIOpenAIApiChatModel

model = AzureAIOpenAIApiChatModel(
    model=os.environ["AZURE_AI_MODEL_DEPLOYMENT_NAME"],
    credential=DefaultAzureCredential(),
)
model.invoke("Tell me a joke and include some emojis.").pretty_print()
```

请参阅 [Microsoft Foundry 对话模型](/oss/integrations/chat/azure_ai)中的设置和使用示例。

### 大语言模型（LLM） {#llms}

<CardGroup cols={2}>
<Card title="Azure OpenAI (文本补全)" href="/oss/integrations/llms/azure_openai" cta="快速入门" icon="message" arrow rich>
通过 LangChain 的 LLM 接口调用 Azure OpenAI 文本补全模型。
</Card>
</CardGroup>

<a id="build-and-deploy-agents" />

### 智能体 {#agents}

在 LangGraph 工作流中把已有的 Foundry 智能体用作节点。要在 Microsoft Foundry 上托管新的 LangGraph 智能体，请参阅[运行时](#runtime)。

<CardGroup cols={2}>
<Card title="Microsoft Foundry 代理服务" href="https://github.com/langchain-ai/langchain-azure/blob/main/libs/azure-ai/README.md#microsoft-foundry-agent-service" cta="快速入门" icon="robot" arrow rich>
使用 `langchain-azure-ai` 将 Foundry Agent Service 智能体作为 LangGraph 工作流节点进行调用。
</Card>
</CardGroup>

#### 使用现有 Foundry 智能体 {#use-an-existing-foundry-agent}

安装 `langchain-azure-ai` 并设置 `AZURE_AI_PROJECT_ENDPOINT`。为当前环境配置 Microsoft Entra ID 身份验证。将 `my-echo-agent` 替换为你的智能体名称。

```python
from langchain_azure_ai.agents import (
    AgentServiceAgentState,
    AgentServiceFactory,
)
from langgraph.graph import END, START, StateGraph

factory = AgentServiceFactory()
agent_node = factory.get_agent_node(
    name="my-echo-agent", version="latest"
)

workflow = StateGraph(AgentServiceAgentState)
workflow.add_node("foundry_agent", agent_node)
workflow.add_edge(START, "foundry_agent")
workflow.add_edge("foundry_agent", END)

graph = workflow.compile()
result = graph.invoke({"messages": [("user", "Hello, world!")]})
result["messages"][-1].pretty_print()
```

要了解如何在 LangGraph 中使用 Foundry 智能体，请参阅 [Microsoft Foundry Agent Service](https://github.com/langchain-ai/langchain-azure/blob/main/libs/azure-ai/README.md#microsoft-foundry-agent-service)。

<a id="runtime" />

### 运行时 {#runtime}

[Microsoft Foundry 托管智能体](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents)在托管基础设施上运行 LangGraph 代码，计算资源、会话生命周期和扩缩容由 Foundry 管理。Responses 托管可选择启用后台执行、进程中断后的故障恢复、流重放，以及根据新的用户输入调整运行行为。这些选项默认关闭。

可通过 OpenAI 兼容的 Responses 端点或支持自定义 JSON 输入与输出的 Invocations 端点开放智能体。LangGraph 托管适配器负责请求转换、响应映射和流式传输。Responses 还提供托管对话历史。

托管智能体可以借助专用的 Microsoft Entra 智能体身份调用 Foundry 模型和 Toolbox 工具。Foundry 还支持基于角色的访问控制（RBAC）、专用网络和 Content Safety 护栏。Application Insights 的追踪功能可帮助排查故障。

<CardGroup cols={2}>
<Card title="Microsoft Foundry 托管代理" href="/oss/integrations/providers/azure_ai#microsoft-foundry-hosted-agents" cta="快速入门" icon="cloud" arrow rich>
将 LangGraph 应用部署到 Microsoft Foundry，作为托管智能体运行。
</Card>
<Card title="Azure Durable Task Scheduler" href="/oss/integrations/providers/azure_ai#durable-langgraph-execution-with-azure-durable-task-scheduler" cta="快速入门" icon="restore" arrow rich>
为 LangGraph 工作流添加持久执行、重试和崩溃恢复。
</Card>
</CardGroup>

#### 托管 LangGraph 智能体 {#host-a-langgraph-agent}

使用 `langchain-azure-ai[hosting]` 在本地运行已编译的 LangGraph 图。从配置好的项目目录中，将 `langgraph.json` 指向导出的图。设置 Foundry 项目端点和模型部署名称，再启动 Responses 端点：

```bash
pip install -U "langchain-azure-ai[hosting]"
export FOUNDRY_PROJECT_ENDPOINT="https://<account>.services.ai.azure.com/api/projects/<project>"
export AZURE_AI_MODEL_DEPLOYMENT_NAME="<model-deployment-name>"
python -m langchain_azure_ai.agents.hosting.run --protocol responses
```

部署时，先用 `azd ai agent init` 初始化托管智能体项目，并在 `azure.yaml` 中使用相同的托管入口，再用 `azd ai agent run` 在本地测试，最后使用 `azd deploy` 部署。仅当需要创建 Foundry 项目或其他 Azure 资源时，才先运行 `azd provision`：

```bash
azd ext install azure.ai.agents
azd auth login
azd ai agent init
azd ai agent run
azd provision
azd deploy
```

想了解为什么要在 Foundry 上托管 LangGraph，可阅读[托管架构介绍](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/hosting-your-langgraph-application-on-microsoft-foundry-agents/4573342)。迁移现有图时，可按 [LangGraph 迁移到 Foundry 的指南](https://github.com/langchain-ai/langchain-azure/blob/main/libs/azure-ai/docs/hosting/host-langgraph-on-foundry.md) 操作。项目配置和部署步骤请参阅 [Microsoft Foundry 托管智能体](/oss/integrations/providers/azure_ai#microsoft-foundry-hosted-agents)与 [Foundry LangGraph 示例](https://github.com/microsoft-foundry/foundry-samples/tree/main/samples/python/hosted-agents/langgraph)。

### 工具 {#tools}

<CardGroup cols={2}>
<Card title="Azure AI services" href="/oss/integrations/tools/azure_ai_services" cta="快速入门" icon="tool" arrow rich>
使用 Azure AI 服务分析文档和图像，并处理语音。
</Card>
<Card title="Microsoft Foundry built-in 工具" href="/oss/integrations/tools/azure_ai#tools" cta="快速入门" icon="tool" arrow rich>
使用内置工具执行网页搜索、文件搜索、代码运行和图像生成。
</Card>
<Card title="Microsoft Foundry Toolbox" href="/oss/integrations/tools/azure_ai#toolboxes" cta="快速入门" icon="tool" arrow rich>
通过 Microsoft Foundry Toolbox 使用内置工具、MCP 服务器提供的工具和技能。
</Card>
<Card title="Azure Logic Apps" href="/oss/integrations/tools/azure_logic_apps" cta="快速入门" icon="tool" arrow rich>
让智能体把 Azure Logic Apps 工作流作为工具调用。
</Card>
</CardGroup>

### 中间件 {#middleware}

<CardGroup cols={2}>
<Card title="Azure AI Content Safety" href="/oss/integrations/middleware/azure_ai" cta="快速入门" icon="link" arrow rich>
使用 Content Safety 检查智能体的输入和输出。
</Card>
</CardGroup>

### 沙箱 {#sandboxes}

<CardGroup cols={2}>
<Card title="Azure Container Apps dynamic sessions" href="/oss/integrations/tools/azure_dynamic_sessions" cta="快速入门" icon="terminal-2" arrow rich>
在临时 Azure Container Apps 会话中运行 Python 代码。
</Card>
<Card title="Azure Container Apps sandboxes" href="https://github.com/langchain-ai/langchain-azure/blob/main/libs/azure-compute/README.md#sandboxes-deep-agents-backend" cta="快速入门" icon="box" arrow rich>
用 `langchain-azure-compute[sandboxes]` 为 Deep Agents 提供 Azure Container Apps 上的有状态工作区。
</Card>
</CardGroup>

<a id="use-deep-agents" />

### 后端 {#backends}

<CardGroup cols={2}>
<Card title="Azure 布料存储" href="/oss/integrations/providers/azure_ai#azure-blob-storage-backend" cta="快速入门" icon="folder" arrow rich>
在 Azure Blob Storage 中持久化 Deep Agents 工作区文件。
</Card>
</CardGroup>

<a id="load-and-retrieve-data" />

### 检索器 {#retrievers}

<CardGroup cols={2}>
<Card title="Azure 人工智能搜索" href="/oss/integrations/retrievers/azure_ai_search" cta="快速入门" icon="search" arrow rich>
从现有的 Azure AI Search 索引中检索文档。
</Card>
</CardGroup>

### 嵌入模型 {#embedding-models}

<CardGroup cols={2}>
<Card title="Microsoft Foundry" href="/oss/integrations/providers/azure_ai#microsoft-foundry-embeddings" cta="快速入门" icon="stack-2" arrow rich>
用 Microsoft Foundry 中部署的模型生成文本嵌入。
</Card>
<Card title="Azure OpenAI" href="/oss/integrations/embeddings/azure_openai" cta="快速入门" icon="stack-2" arrow rich>
用 Azure OpenAI 中部署的模型生成文本嵌入。
</Card>
</CardGroup>

### 向量存储 {#vector-stores}

<CardGroup cols={2}>
<Card title="Azure Cosmos DB for MongoDB vCore" href="/oss/integrations/vectorstores/azure_cosmos_db_mongo_vcore" cta="快速入门" icon="database" arrow rich>
在 Azure Cosmos DB for MongoDB vCore 中存储嵌入向量并搜索文档。
</Card>
<Card title="Azure Cosmos DB for NoSQL" href="/oss/integrations/vectorstores/azure_cosmos_db_no_sql" cta="快速入门" icon="database" arrow rich>
在 Azure Cosmos DB for NoSQL 中存储嵌入向量并搜索文档。
</Card>
<Card title="Azure 数据库 PostgreSQL" href="/oss/integrations/vectorstores/azure_db_for_postgresql" cta="快速入门" icon="database" arrow rich>
在 Azure Database for PostgreSQL 中利用 DiskANN 索引执行向量搜索。
</Card>
<Card title="Azure SQL Database" href="/oss/integrations/providers/azure_ai#azure-sql-database" cta="快速入门" icon="database" arrow rich>
在 Azure SQL Database 中存储和查询嵌入向量。
</Card>
<Card title="pgvector" href="/oss/integrations/vectorstores/pgvector" cta="快速入门" icon="database" arrow rich>
使用 pgvector 扩展存储嵌入向量并搜索 PostgreSQL 数据。
</Card>
<Card title="Azure 人工智能搜索" href="/oss/integrations/vectorstores/azuresearch" cta="快速入门" icon="search" arrow rich>
在 Azure AI Search 中存储嵌入向量，执行向量搜索、混合搜索和语义搜索。
</Card>
</CardGroup>

<a id="persist-history-and-cache-responses" />
<a id="memory" />

### 对话消息历史 {#chat-message-history}

<CardGroup cols={2}>
<Card title="Azure Cosmos DB (chat message history)" href="/oss/integrations/providers/azure_ai#azure-cosmos-db-chat-message-history" cta="快速入门" icon="messages" arrow rich>
在 Azure Cosmos DB 中持久化并检索对话消息。
</Card>
</CardGroup>

<a id="caching" />

### 缓存 {#caches}

<CardGroup cols={2}>
<Card title="Azure Cosmos DB (semantic cache)" href="/oss/integrations/providers/azure_ai#azure-cosmos-db-semantic-cache" cta="快速入门" icon="database" arrow rich>
使用 Azure Cosmos DB 为语义相近的提示词复用缓存的模型响应。
</Card>
</CardGroup>

### 文档加载器 {#document-loaders}

<CardGroup cols={2}>
<Card title="Azure 布料存储" href="/oss/integrations/document_loaders/azure_blob_storage" cta="快速入门" icon="file-text" arrow rich>
将 Azure Blob Storage 中的文件加载为 LangChain 文档。
</Card>
</CardGroup>
