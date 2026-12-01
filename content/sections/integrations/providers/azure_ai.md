---
title: "Azure AI integrations"
titleZh: "Azure AI 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/azure_ai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Azure AI。"
---

# Azure AI 集成

本页介绍在 [Microsoft Azure](https://azure.microsoft.com/) 上如何选择 Azure AI 软件包、配置 Foundry，以及使用记忆、向量存储、后端、托管智能体和持久执行。以卡片形式浏览各项 Microsoft 集成，请参阅 [Microsoft 集成](/oss/integrations/providers/microsoft)。

Azure AI、Dynamic Sessions 和 SQL Server 集成包在
[langchain-azure](https://github.com/langchain-ai/langchain-azure) 仓库中维护。
同一仓库也维护 Azure Durable Task Scheduler 扩展。

Foundry 资源包含 Azure OpenAI 能力，并提供更丰富的模型目录、智能体服务和评估功能。如果正在使用 Azure OpenAI 资源，可以[升级为 Foundry 资源](https://learn.microsoft.com/en-us/azure/foundry/how-to/upgrade-azure-openai)，保留现有 API 端点、状态和安全配置，同时获得 Foundry 功能。

如需托管智能体，可使用 [Microsoft Foundry 托管智能体](#microsoft-foundry-hosted-agents)，将自定义 LangGraph 代码部署到托管平台，由平台提供运行时、会话、扩缩容、身份及协议端点。

## 选择软件包 {#choose-a-package}

`langchain-azure-ai` 与 [`langchain-openai`](https://reference.langchain.com/python/langchain-openai) 相互补充，不可互相替代。`langchain-azure-ai` 依赖 `langchain-openai`，其对话和嵌入类分别继承自 [`ChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/base/ChatOpenAI) 和 [`OpenAIEmbeddings`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings)。因此，安装 Azure 软件包后，依赖链中仍包含 OpenAI 软件包。

参考下表选择起点：

| 场景 | 软件包 |
| ------------------------------------------------------------------------------------------------------ | -------------------- |
| 以 Foundry 项目为核心的新应用 | `langchain-azure-ai` |
| Foundry Agent Service、托管 LangGraph、Toolbox、Content Safety、Azure 工具或 Application Insights | `langchain-azure-ai` |
| 通过 Foundry 项目端点配置嵌入 | `langchain-azure-ai` |
| 在 Azure Durable Task Scheduler（DTS）上持久运行 LangGraph 和 LangChain 智能体 | `langchain-azure-compute[durabletask]` |
| 直接调用 Azure OpenAI v1 对话 API | `langchain-openai` |
| 同一套代码需要在 OpenAI 与 Azure 之间切换 | `langchain-openai` |
| 现有 [`AzureChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI) 应用 | `langchain-openai` |
| 传统的按日期标识版本的 Azure OpenAI API | `langchain-openai` |
| 文本补全大语言模型接口 | `langchain-openai` |
| 尽量减少依赖与运维范围 | `langchain-openai` |

从 `langchain-openai` 迁移到 `langchain-azure-ai`，不能只换导入路径：

- 配置不同。`azure_endpoint`、`azure_deployment`、`api_version` 及令牌提供程序相关参数，分别改用 `project_endpoint` 或 `endpoint`、`model` 和 `credential`。
- 默认行为不同。`AzureAIOpenAIApiChatModel` 解析到项目端点时，默认使用 Responses API。设置 `use_responses_api=False`，可保留 Chat Completions 行为。
- `langchain-azure-ai` 中没有与 [`AzureOpenAI`](https://reference.langchain.com/python/langchain-openai/llms/azure/AzureOpenAI) 等效的文本补全大语言模型。
- [`AzureChatOpenAI`](https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI) 具有 Azure 特有的响应元数据和内容筛选处理逻辑，Foundry 对话模型并不提供相同的行为。
- 两个软件包都遵循官方 OpenAI 架构，因此 DeepSeek、Mistral 等兼容提供商返回的非标准字段可能无法保留。

## 对话模型 {#chat-models}

Microsoft 提供三种通过 Azure 访问对话模型的主要方式：

1. **Microsoft Foundry**（推荐用于以项目为核心的应用）：通过 Foundry 项目端点和 Azure 凭据，使用 `langchain-azure-ai` 的 `AzureAIOpenAIApiChatModel`。此软件包还集成了 Foundry 智能体、托管、工具、Content Safety、检索及可观测性。
2. **[Azure OpenAI](https://learn.microsoft.com/en-us/azure/ai-services/openai/)**：直接调用 v1 API，或需要在 OpenAI 与 Azure 间切换时，使用 `langchain-openai` 中的 `ChatOpenAI`。对于传统版本的 Azure OpenAI API 和已有应用，使用 `AzureChatOpenAI`。
3. **[Azure ML](https://learn.microsoft.com/en-us/azure/machine-learning/)**：通过 Azure Machine Learning 部署和管理自定义或经过微调的开源模型。

可以先用 `langchain-azure-ai` 访问 [Azure AI Foundry](https://learn.microsoft.com/en-us/azure/ai-studio/how-to/model-catalog-overview) 中可用的模型。

<a id="azure-ai-chat-completions" />

### 兼容 OpenAI 的模型 {#openai-compatible-models}

使用 `AzureAIOpenAIApiChatModel` 类访问 Azure OpenAI、DeepSeek R1、Cohere、Phi 和 Mistral 等模型。

```bash pip
pip install -U langchain-azure-ai
```

```bash uv
uv add langchain-azure-ai
```

配置端点。可以配合 `DefaultAzureCredential` 使用项目端点，也可以直接设置 API 密钥。

```bash
export AZURE_AI_PROJECT_ENDPOINT=your-project-endpoint
```

```python
from langchain_azure_ai.chat_models import AzureAIOpenAIApiChatModel
from azure.identity import DefaultAzureCredential

llm = AzureAIOpenAIApiChatModel(
    model="gpt-6.1-sol",
    credential=DefaultAzureCredential(),
    # 解析到项目端点时默认使用 Responses API；设为 False 则使用 Chat Completions API。
    use_responses_api=True,
)

llm.invoke('Tell me a joke and include some emojis')
```

## 大语言模型 {#llms}

Microsoft 提供两种通过 Azure 访问大语言模型的主要方式：

1. **[Azure OpenAI](https://learn.microsoft.com/en-us/azure/ai-services/openai/)**（推荐）：用 `langchain-openai` 的 `AzureOpenAI` 访问 Azure OpenAI 文本补全部署。
2. **[Azure ML](https://learn.microsoft.com/en-us/azure/machine-learning/)**：使用 Azure Machine Learning 在线端点上托管的自定义或开源模型。

## 嵌入模型 {#embedding-models}

根据应用连接 Azure 的方式选择嵌入集成：

1. **Microsoft Foundry**（推荐用于以项目为核心的应用）：用 Foundry 项目配置及 Azure 凭据，调用 `langchain-azure-ai` 中的 `AzureAIOpenAIApiEmbeddingsModel`。
2. **[Azure OpenAI](https://learn.microsoft.com/en-us/azure/ai-services/openai/)**：对于直连或传统 Azure OpenAI 端点、现有应用，或希望减少依赖的情况，使用 `langchain-openai` 中的 [`AzureOpenAIEmbeddings`](https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings)。

### Microsoft Foundry 嵌入 {#microsoft-foundry-embeddings}

```bash pip
pip install -U langchain-azure-ai
```

```bash uv
uv add langchain-azure-ai
```

配置端点。可以配合 `DefaultAzureCredential` 使用项目端点，也可以直接设置 API 密钥。

```bash
export AZURE_AI_PROJECT_ENDPOINT=your-project-endpoint
```

```python
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.embeddings import AzureAIOpenAIApiEmbeddingsModel

embeddings = AzureAIOpenAIApiEmbeddingsModel(
    model="text-embedding-3-small",  # your Foundry model deployment name
    credential=DefaultAzureCredential(),
)
```

> [!NOTE]
>
> 目前，Foundry 项目配置会推导出一个直连的 `/openai/v1` 端点，因为嵌入目前还不能通过项目端点本身提供。


## 后端 {#backends}

### Azure Blob Storage 后端 {#azure-blob-storage-backend}

> [Azure Blob Storage](https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blobs-introduction) 是 Microsoft 的云对象存储解决方案。`AzureBlobBackend` 实现了 Deep Agents 的 `BackendProtocol`，让深度智能体可以将整个工作区（文件、记忆和产物）持久化到 Blob 容器中。

> [!NOTE]
>
> `AzureBlobBackend` 属于 `langchain-azure-storage` 软件包，目前处于**公开预览**阶段。


安装时添加 `deepagents` 可选依赖项（需要 Python 3.11 或更高版本）：

```bash pip
pip install -U "langchain-azure-storage[deepagents]"
```

```bash uv
uv add "langchain-azure-storage[deepagents]"
```


```python
from langchain_azure_storage.deepagents import AzureBlobBackend
```

**快速入门：**

```python
from deepagents import create_deep_agent
from langchain_azure_storage.deepagents import AzureBlobBackend

backend = AzureBlobBackend(
    account_url="https://<my-storage-account-name>.blob.core.windows.net",
    container_name="agent-workspace",
    prefix="session-001/",  # Optional: isolate each agent/session under a prefix.
)

agent = create_deep_agent(backend=backend)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "Write a hello world script to hello.py"}]}
)
```

后端默认使用 [`DefaultAzureCredential`](https://learn.microsoft.com/en-us/azure/developer/python/sdk/authentication/credential-chains?tabs=dac#defaultazurecredential-overview)，也可通过 `credential` 参数覆盖。

更多信息见[后端集成](/oss/integrations/backends)。完整用法及安全指南见[软件包仓库](https://github.com/langchain-ai/langchain-azure/tree/main/libs/azure-storage)。

## 记忆 {#memory}

### Azure Cosmos DB 对话消息历史 {#azure-cosmos-db-chat-message-history}

> [Azure Cosmos DB](https://learn.microsoft.com/azure/cosmos-db/) 为对话式 AI 应用存储对话消息历史，支持低延迟、高可用地保存及读取对话历史。

```bash pip
pip install langchain-azure-cosmosdb
```

```bash uv
uv add langchain-azure-cosmosdb
```


配置 Azure Cosmos DB 连接（同步或异步，使用访问密钥或 Microsoft Entra ID）：

```python
from langchain_azure_cosmosdb import CosmosDBChatMessageHistory

history = CosmosDBChatMessageHistory(
    cosmos_endpoint="https://<your-account>.documents.azure.com:443/",
    cosmos_database="<your-database>",
    cosmos_container="<your-container>",
    session_id="<session-id>",
    user_id="<user-id>",
    credential="<your-key-or-token-credential>",
    ttl=3600,  # optional: messages expire after 1 hour
)
history.prepare_cosmos()

history.add_user_message("Hello!")
history.add_ai_message("Hi there!")
```

异步用法请从同一个软件包导入 `AsyncCosmosDBChatMessageHistory`。

### Azure Cosmos DB 语义缓存 {#azure-cosmos-db-semantic-cache}

> [`AzureCosmosDBNoSqlSemanticCache`](https://github.com/langchain-ai/langchain-azure/tree/main/libs/azure-cosmosdb) 基于向量相似度，将大语言模型响应缓存到 Azure Cosmos DB for NoSQL。当再次收到语义相似的提示时，返回缓存结果。

```bash pip
pip install langchain-azure-cosmosdb
```

```bash uv
uv add langchain-azure-cosmosdb
```


```python
from azure.cosmos import CosmosClient, PartitionKey
from langchain_core.globals import set_llm_cache
from langchain_azure_cosmosdb import AzureCosmosDBNoSqlSemanticCache

cosmos_client = CosmosClient("<endpoint>", "<key>")

cache = AzureCosmosDBNoSqlSemanticCache(
    cosmos_client=cosmos_client,
    embedding=embedding,
    vector_embedding_policy=vector_embedding_policy,
    indexing_policy=indexing_policy,
    cosmos_container_properties={"partition_key": PartitionKey(path="/id")},
    cosmos_database_properties={"id": "cache-db"},
    vector_search_fields={"text_field": "text", "embedding_field": "embedding"},
    database_name="cache-db",
    container_name="cache-container",
)

set_llm_cache(cache)
```

异步用法请导入 `AsyncAzureCosmosDBNoSqlSemanticCache`。

## 向量存储 {#vector-stores}

### Azure Cosmos DB for NoSQL 向量搜索 {#azure-cosmosdb-nosql-vector-search}

> [Azure CosmosDB NoSQL](https://azure.microsoft.com/en-us/products/cosmos-db/) 是一个面向现代应用的全托管、
> 全球分布式、无服务器文档数据库。它通过灵活的
> JSON 文档存储数据，使用类似 SQL 的查询语言，提供高性能、低延迟和
> 自动弹性扩缩容。它还集成了向量搜索功能，可用于生成式 AI 和 RAG
> 等 AI 工作负载。这意味着可以在同一个数据库中存储、索引和查询向量嵌入及
> 业务数据。你可以将向量相似度搜索与传统
> 关键词搜索结合，以获取相关结果，并可选择多种索引方式来优化性能。
> 这种统一方案简化了应用架构，并确保数据一致性。

需要安装 `langchain-azure-cosmosdb` 和 `azure-cosmos` 软件包，才能使用此向量存储。

```bash pip
pip install -qU langchain-azure-cosmosdb azure-cosmos
```

```bash uv
uv add langchain-azure-cosmosdb azure-cosmos
```

```python
from langchain_azure_cosmosdb import AzureCosmosDBNoSqlVectorSearch

vector_search = AzureCosmosDBNoSqlVectorSearch.from_documents(
    documents=docs,
    embedding=openai_embeddings,
    cosmos_client=cosmos_client,
    database_name=database_name,
    container_name=container_name,
    vector_embedding_policy=vector_embedding_policy,
    full_text_policy=full_text_policy,
    indexing_policy=indexing_policy,
    cosmos_container_properties=cosmos_container_properties,
    cosmos_database_properties={},
    full_text_search_enabled=True,
)
```

请参阅[使用示例](/oss/integrations/vectorstores/azure_cosmos_db_no_sql)。


### Azure CosmosDB Mongo vCore 向量搜索 {#azure-cosmosdb-mongo-vcore-vector-search}

> [Azure CosmosDB Mongo vCore](https://learn.microsoft.com/en-us/azure/documentdb/) 架构便于
创建完全支持原生 MongoDB 的数据库。将应用指向 API for MongoDB（vCore）
集群的连接字符串后，你可以沿用 MongoDB 的使用经验，继续使用熟悉的
MongoDB 驱动程序、SDK 及工具。

安装 `pymongo` 和 `langchain-azure-cosmosdb` 以使用此向量存储。

```bash pip
pip install -qU pymongo langchain-azure-cosmosdb
```

```bash uv
uv add pymongo langchain-azure-cosmosdb
```

```python
from langchain_azure_cosmosdb import AzureCosmosDBMongoVCoreVectorSearch

vectorstore = AzureCosmosDBMongoVCoreVectorSearch.from_documents(
    docs,
    openai_embeddings,
    collection=collection,
    index_name=INDEX_NAME,
)
```

请参阅[使用示例](/oss/integrations/vectorstores/azure_cosmos_db_mongo_vcore)。

### Azure SQL 数据库 {#azure-sql-database}

> [Azure SQL Database](https://learn.microsoft.com/azure/azure-sql/database/sql-database-paas-overview?view=azuresql) 兼具可扩展性、安全性和高可用性，并提供现代数据库解决方案的各项功能。它还提供专用 Vector 数据类型及内置函数，可直接在关系数据库中存储和查询向量嵌入。这样无需单独部署向量数据库或维护相关集成，就能提高方案的安全性并降低整体复杂度。

使用已有的 SQL Server 数据库执行向量搜索，可以提升数据处理能力、减少费用，并避免迁移到新系统的困难。

#### 安装与配置 {#installation-and-setup}

请参阅[详细配置说明](https://learn.microsoft.com/azure/azure-sql/database/ai-artificial-intelligence-intelligent-applications?view=azuresql)。

安装 `langchain-sqlserver` 软件包：

```bash pip
pip install -U langchain-sqlserver
```

```bash uv
uv add langchain-sqlserver
```

#### 在 Microsoft Azure 上部署 Azure SQL 数据库 {#deploy-azure-sql-db-on-microsoft-azure}

[免费注册](https://learn.microsoft.com/azure/azure-sql/database/free-offer?view=azuresql)即可开始。

请参阅[使用示例](https://learn.microsoft.com/azure/azure-sql/database/ai-artificial-intelligence-intelligent-applications?view=azuresql)。

```python
from langchain_sqlserver import SQLServer_VectorStore
```

### Azure AI 搜索 {#azure-ai-search}

> [Azure AI Search](https://learn.microsoft.com/azure/search/search-what-is-azure-search) 是一项云搜索服务，
> 用于向量、关键词和混合检索。

`AzureSearch` 向量存储和 `AzureAISearchRetriever` 检索器由 `langchain-azure-ai` 提供。

```python
from langchain_azure_ai.retrievers import AzureAISearchRetriever
from langchain_azure_ai.vectorstores import AzureSearch
```

请参阅[向量存储指南](/oss/integrations/vectorstores/azuresearch)和[检索器指南](/oss/integrations/retrievers/azure_ai_search)。

## 运行时 {#runtime}

### Microsoft Foundry 托管智能体 {#microsoft-foundry-hosted-agents}

[Microsoft Foundry 托管智能体](https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/langchain-hosted-agents) 在托管运行时中运行自定义 LangGraph 代码。使用 `langchain_azure_ai.agents.hosting` 软件包公开编译后的 LangGraph 图，由 Foundry 管理运行时、会话、扩缩容、身份及协议端点。

> [!NOTE]
>
> LangGraph 托管要求 `langchain-azure-ai[hosting]>=1.3.0`。


开始之前，需要准备 Azure 订阅、Foundry 项目、已部署的对话模型、Python 3.11 或更高版本，以及 Azure CLI 身份验证。若要部署智能体，还需要项目上的 Foundry Project Manager 角色。

- **了解托管架构**：阅读 [在 Microsoft Foundry 上托管 LangGraph 应用](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/hosting-your-langgraph-application-on-microsoft-foundry-agents/4573342)，了解架构和托管运行时的优势。
- **迁移现有图**：按 [LangGraph 迁移到 Foundry 的指南](https://github.com/langchain-ai/langchain-azure/blob/main/libs/azure-ai/docs/hosting/host-langgraph-on-foundry.md) 逐步操作。
- **运行和部署**：参阅 [LangGraph 托管指南](https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/langchain-hosted-agents) 和 [Foundry LangGraph 示例](https://github.com/microsoft-foundry/foundry-samples/tree/main/samples/python/hosted-agents/langgraph)，了解前置条件、本地运行和部署流程。

根据客户端与智能体的交互方式，选择托管协议：

| 协议 | 运行参数 | SDK 托管类 | 端点 | 适用场景 |
| ----------- | ------------------------ | ----------------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Responses | `--protocol responses` | `ResponsesHostServer` | `/responses` | 需要兼容 OpenAI 的对话、流式输出、响应历史或对话线程。大多数对话智能体应从此协议开始。 |
| Invocations | `--protocol invocations` | `InvocationsHostServer` | `/invocations` | 需要自定义 JSON 结构、Webhook 风格的端点或非对话式处理。 |

> [!NOTE]
>
> 如果托管图通过 Responses API 使用以 `BaseChatOpenAI` 为基础的模型，请设置 `output_version="responses/v1"`。如果使用 `langchain-openai` 1.0.0 或更高版本，且没有用 `LC_OUTPUT_VERSION` 覆盖该设置，可以省略它。这一建议适用于 Responses 和 Invocations 托管协议。


完整运行示例见 [Responses 协议](https://github.com/microsoft-foundry/foundry-samples/tree/main/samples/python/hosted-agents/langgraph/responses/10-run)和 [Invocations 协议](https://github.com/microsoft-foundry/foundry-samples/tree/main/samples/python/hosted-agents/langgraph/invocations/03-run)。

#### 使用由配置驱动的运行器 {#use-the-configuration-driven-runner}

如果智能体已通过 LangGraph CLI 运行，请在同一个项目目录下使用 `langchain_azure_ai.agents.hosting.run` 工具。运行器使用现有 `langgraph.json` 配置加载编译后的图，无需修改代码。

设置 Foundry 项目端点和模型部署名称，然后在启动托管服务时选择协议：


<details>
<summary>Responses 协议</summary>

```bash
export FOUNDRY_PROJECT_ENDPOINT="https://<account>.services.ai.azure.com/api/projects/<project>"
export AZURE_AI_MODEL_DEPLOYMENT_NAME="<model-deployment-name>"
python -m langchain_azure_ai.agents.hosting.run --protocol responses
```

</details>


<details>
<summary>Invocations 协议</summary>

```bash
export FOUNDRY_PROJECT_ENDPOINT="https://<account>.services.ai.azure.com/api/projects/<project>"
export AZURE_AI_MODEL_DEPLOYMENT_NAME="<model-deployment-name>"
python -m langchain_azure_ai.agents.hosting.run --protocol invocations
```

</details>


部署时，将 `azure.yaml` 中智能体服务的 `codeConfiguration.entryPoint` 设为同一个运行器和协议。保留现有的项目路径、运行时和依赖解析设置：


<details>
<summary>Responses 协议</summary>

```yaml
services:
    my-agent:
        codeConfiguration:
            entryPoint: '-m langchain_azure_ai.agents.hosting.run --protocol responses'
```

</details>


<details>
<summary>Invocations 协议</summary>

```yaml
services:
    my-agent:
        codeConfiguration:
            entryPoint: '-m langchain_azure_ai.agents.hosting.run --protocol invocations'
...
```

</details>


#### 使用 SDK 托管类 {#use-the-sdk-host-classes}

如需自定义服务器构建、直接控制服务器生命周期，或者实现自定义路由或处理器等高级托管功能，请使用 SDK 托管类：


<details>
<summary>Responses 协议</summary>

```python
from langchain_azure_ai.agents.hosting import ResponsesHostServer

ResponsesHostServer(graph).run()
```

</details>


<details>
<summary>Invocations 协议</summary>

```python
from langchain_azure_ai.agents.hosting import InvocationsHostServer

InvocationsHostServer(graph).run()
```

</details>



不论用哪种方式，都可以执行 `azd ai agent init` 初始化托管智能体项目，执行 `azd ai agent run` 在本地测试，再执行 `azd deploy` 部署。只有需要创建 Foundry 项目或其他 Azure 资源时，才先运行 `azd provision`。也可以使用 Visual Studio Code 的 Foundry Toolkit 扩展部署。

Microsoft Learn 指南提供两种协议的完整示例，涵盖对话状态、人工介入流程、测试、部署和故障排查。

### 使用 Azure Durable Task Scheduler 持久执行 LangGraph {#durable-langgraph-execution-with-azure-durable-task-scheduler}

`langchain_azure_compute.graph` 通过 `attach_durability(graph, name="...")`，将已编译的 LangGraph `StateGraph`、LangChain `create_agent` 工作流或 Deep Agents `create_deep_agent` 图封装到确定性的 [Azure Durable Task Scheduler（DTS）](https://learn.microsoft.com/azure/durable-task/scheduler/durable-task-scheduler) 编排中。模型调用、工具及图步骤在活动中执行，而不是在重放的编排器中执行。`create_deep_agent` 还需要 `deepagents` 软件包。

> [!NOTE]
>
> 持久执行集成目前处于公开预览阶段，API 可能发生变化。需要 `langchain-azure-compute` 0.2.0 或更高版本。


适配器将执行控制面与图状态面分离。把检查点存放在 LangGraph 检查点保存器中，例如 `SqliteSaver`、`PostgresSaver` 或 `CosmosDBSaver`，并确保所有工作进程都能访问持久化检查点存储。使用持久化保存器时，步骤切换会传递检查点的引用，持久工具和节点的输入、输出以及最终结果仍通过 DTS 传递。如果没有提供检查点保存器，适配器会附加 `InMemorySaver`，并将检查点包放进 DTS 载荷。

- **活动隔离：** 用 `@durable_tool(retries=3)` 为工具配置独立的重试策略，用 `@durable_node` 将图节点隔离为单独的活动。
- **工作进程故障转移：** 已在同一图及任务中心注册的另一个工作进程，可从持久化进度继续执行。
- **等待人工介入：** LangGraph 的 `interrupt()` 通过 DTS 外部事件暂停执行，等待期间不占用工作线程，也不消耗计算资源。用 `run.wait_pending()` 读取中断，再用 `run.resume(pending, value)` 继续。
- **Azure Functions HTTP 路由：** `LangGraphFunctionApp` 在 Azure Functions Python v2 上公开启动、状态和响应路由。HTTP 控制路由不能代替图工作进程。请针对同一调度程序和任务中心运行专用 `DurableTaskSchedulerWorker` 副本。Consumption 或 Flex 计划不支持嵌入工作进程。函数应用还要求验证调用方身份，并检查每个实例的所有权。参阅 [Azure Functions 人工介入示例](https://github.com/langchain-ai/langchain-azure/tree/main/samples/langgraph-durabletask/10_azure_functions_hitl)。

安装持久执行的可选依赖，同时安装 Foundry 模型集成：

```bash pip
pip install -U "langchain-azure-compute[durabletask]" langchain-azure-ai
```

```bash uv
uv add "langchain-azure-compute[durabletask]" langchain-azure-ai
```

为部署的模型设置 `AZURE_AI_PROJECT_ENDPOINT` 与 `AZURE_AI_MODEL_DEPLOYMENT_NAME`，并使用 Microsoft Entra ID 进行身份验证（本地开发可用 `az login`）。所用凭据必须对该 Foundry 项目拥有 Foundry User 角色。

Azure DTS 需要设置 `DURABLE_TASK_SCHEDULER_CONNECTION_STRING`。在生产环境中请使用托管标识，并在目标调度程序或任务中心为该标识授予 Durable Task Data Contributor 角色。如果本地 DTS 模拟器正在运行，则设置 `DTS_ENDPOINT=127.0.0.1:8080`。`sdk_options()` 会解析这些连接和身份验证设置。

本例将一个只读工具作为隔离活动运行，最多尝试三次：

```python
import os

from azure.identity import DefaultAzureCredential
from durabletask.azuremanaged.client import DurableTaskSchedulerClient
from durabletask.azuremanaged.worker import DurableTaskSchedulerWorker
from langchain.agents import create_agent
from langchain.messages import HumanMessage
from langchain.tools import tool
from langchain_azure_ai.chat_models import AzureAIOpenAIApiChatModel
from langchain_azure_compute.graph import attach_durability, durable_tool, sdk_options


@durable_tool(retries=3)
@tool
def get_order_status(order_id: str) -> str:
    """Look up an order's status (replace with your order service)."""
    return f"Order {order_id} has shipped."


model = AzureAIOpenAIApiChatModel(
    project_endpoint=os.environ["AZURE_AI_PROJECT_ENDPOINT"],
    credential=DefaultAzureCredential(),
    model=os.environ["AZURE_AI_MODEL_DEPLOYMENT_NAME"],
    use_responses_api=True,
)
agent = create_agent(model=model, tools=[get_order_status])
reg = attach_durability(agent, name="support_agent")

opts = sdk_options()
worker = DurableTaskSchedulerWorker(**opts)
sdk = DurableTaskSchedulerClient(**opts)
try:
    reg.register(worker)
    worker.start()
    run = reg.client(sdk).start(
        {"messages": [HumanMessage(content="What is the status of order 42?")]}
    )
    result = run.wait_result(timeout=60)
    print(result["messages"][-1].content_blocks)
finally:
    worker.stop()
    sdk.close()
```

> [!WARNING]
>
> 活动至少执行一次，并不保证只执行一次。如果在发生外部副作用之后、确认该活动完成之前出现崩溃，副作用可能重复发生。在对外部系统执行变更的位置使用持久的幂等键，例如 `runtime.config["metadata"]["durable_call_id"]`。DTS 历史记录包含活动的输入和输出，也可能包含检查点和最终图状态。请独立于检查点存储，单独审视 DTS 的保留和清除设置。


检查点配置、载荷限制、人工审批和生产托管见[持久执行软件包指南](https://github.com/langchain-ai/langchain-azure/tree/main/libs/azure-compute#durable-langgraph-execution-durable-task-scheduler)。

## 示例和教程 {#samples-and-tutorials}

- [microsoft-foundry/foundry-samples 中的 LangGraph 托管智能体示例](https://github.com/microsoft-foundry/foundry-samples/tree/main/samples/python/hosted-agents/langgraph)：借助 Responses、Invocations 及 A2A 示例，在本地运行 LangGraph 智能体，或将其部署到 Microsoft Foundry。
- [Durable Task Scheduler（DTS）的 LangGraph 示例](https://github.com/langchain-ai/langchain-azure/tree/main/samples/langgraph-durabletask)：运行持久化图和智能体，支持为每个工具单独重试、人工审批、检查点存储及 Azure Functions HTTP 托管。
- [Azure-Samples/langchain-azure-openai-starter](https://github.com/Azure-Samples/langchain-azure-openai-starter)：从能够用于生产环境的 LangChain 与 Azure OpenAI 应用模板开始，通过一条 `azd` 命令直接部署到 Azure。
- [microsoft/langchain-for-beginners](https://github.com/microsoft/langchain-for-beginners)：介绍如何将 LangChain 与 Azure OpenAI 搭配使用的实操课程。
- [Azure-Samples/langchain-agent-python](https://github.com/Azure-Samples/langchain-agent-python)：在 Azure 上构建并部署 LangChain 智能体。
