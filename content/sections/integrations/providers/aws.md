---
title: "AWS (Amazon) integrations"
titleZh: "AWS（Amazon）集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/aws"
status: "translated"
descriptionZh: "使用LangChain Python与AWS(Amazon)集成。"
---

# AWS（Amazon）集成

本页介绍 LangChain 与 [Amazon Web Services（AWS）](https://aws.amazon.com/) 平台的全部集成。



## 对话模型 {#chat-models}

### Bedrock Mantle {#bedrock-mantle}

[AWS Bedrock Mantle API](https://docs.aws.amazon.com/bedrock/latest/userguide/inference-responses-api.html#bedrock-mantle-responses) 通过 OpenAI 和 Anthropic Messages 协议提供模型。建议通过 `ChatOpenAIMantle` 和 `ChatAnthropicMantle` 接口访问这些模型。

这两个类都可通过 `bedrock_api_key` 参数或 `AWS_BEARER_TOKEN_BEDROCK` 环境变量接收 Bedrock API 密钥。如果两者均未配置，就会从标准 AWS 凭据生成短期 API 密钥，并在后台自动刷新。

`ChatOpenAIMantle` 继承自 `BaseChatOpenAI`。使用示例和功能请参阅相应的 [Responses API 文档](/oss/python/integrations/chat/openai#responses-api)，支持的模型请参阅 [AWS Mantle 的 OpenAI 兼容 API 文档](https://docs.aws.amazon.com/bedrock/latest/userguide/inference-responses-api.html#bedrock-mantle-responses)。

`ChatAnthropicMantle` 继承自 `ChatAnthropic`，调用 Mantle 上的 Anthropic Messages 端点。使用示例和功能请参阅 [`ChatAnthropic` 文档](/oss/python/integrations/chat/anthropic)，支持的模型请参阅 [AWS Mantle Anthropic API 文档](https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-anthropic-claude-messages.html)。

```python
from langchain_aws import ChatOpenAIMantle, ChatAnthropicMantle

openai_model = ChatOpenAIMantle(
    model="openai.gpt-5.6-luna",
    region_name="us-east-1",
)

anthropic_model = ChatAnthropicMantle(
    model="anthropic.claude-opus-5-5",
    region_name="us-east-1",
)
```

### Bedrock Converse {#bedrock-converse}

>[Amazon Bedrock](https://aws.amazon.com/bedrock/) 是一项全托管服务。你可以通过同一个 API，在来自
> `AI21 Labs`、`Anthropic`、`Cohere`、
> `Meta`、`OpenAI`、`Stability AI` 和 `Amazon` 等领先 AI 公司的高性能基础模型（FM）中选择。 
> `Amazon Bedrock` 是无服务器服务，无需管理任何基础设施。你可以用熟悉的 AWS 服务，
> 安全地将生成式 AI 功能集成并部署到应用中。

AWS Bedrock 提供 [Converse API](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html)，
为 Bedrock 模型提供统一的对话接口。你可以
查看[所有支持的模型](https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html)。

见[使用示例](/oss/integrations/chat/bedrock)。

```python
from langchain_aws import ChatBedrockConverse
```

## 嵌入模型 {#embedding-models}

### Bedrock {#bedrock}

见[使用示例](/oss/integrations/embeddings/bedrock)。
```python
from langchain_aws import BedrockEmbeddings
```

## 向量存储 {#vector-stores}

### Amazon DynamoDB {#amazon-dynamodb}

[Amazon DynamoDB](https://aws.amazon.com/dynamodb/) 是全托管 NoSQL 数据库。用 `DynamoDBVectorStore` 将文档存为 DynamoDB 项目，并通过 DynamoDB 向量索引查询，使业务数据和检索共用同一张表。

```python
from langchain_aws.vectorstores import DynamoDBVectorStore
```

### Amazon MemoryDB {#amazon-memorydb}

[Amazon MemoryDB](https://aws.amazon.com/memorydb/) 是持久化的内存数据库服务，性能极高。MemoryDB 兼容流行的开源数据存储 Redis OSS，
因此可以继续使用熟悉、灵活易用的 Redis OSS API 与命令快速构建应用。

`InMemoryVectorStore` 类提供可连接 Amazon MemoryDB 的向量存储。

```python
from langchain_aws.vectorstores.inmemorydb import InMemoryVectorStore

vds = InMemoryVectorStore.from_documents(
            chunks,
            embeddings,
            redis_url="rediss://cluster_endpoint:6379/ssl=True ssl_cert_reqs=none",
            vector_schema=vector_schema,
            index_name=INDEX_NAME,
        )
```
见[使用示例](/oss/integrations/vectorstores/memorydb)。

### Amazon S3 Vectors {#amazon-s3-vectors}

[Amazon S3 Vectors](https://aws.amazon.com/s3/features/vectors/) 是原生支持向量存储与查询的云对象存储。使用 `AmazonS3Vectors` 可以在 S3 向量存储桶中存储与查询嵌入，无需预配基础设施。

```python
from langchain_aws.vectorstores import AmazonS3Vectors
```

见[使用示例](/oss/integrations/vectorstores/s3_vectors)。

### Valkey {#valkey}

[Valkey](https://valkey.io/) 是高性能的开源键值存储，可用于缓存、消息队列等工作负载，也可作为主数据库。使用 `ValkeyVectorStore` 连接 [Amazon ElastiCache for Valkey](https://aws.amazon.com/elasticache/) 或 [Amazon MemoryDB for Valkey](https://aws.amazon.com/memorydb/)。

```python
from langchain_aws.vectorstores import ValkeyVectorStore
```

见[使用示例](/oss/integrations/vectorstores/valkey)。

## 检索器 {#retrievers}

### Amazon Bedrock（知识库） {#amazon-bedrock-knowledge-bases}

> [Amazon Bedrock 知识库](https://aws.amazon.com/bedrock/knowledge-bases/)是
> `Amazon Web Services`（`AWS`）的一项服务，可以用你的私有数据
> 定制基础模型的响应，快速构建 RAG 应用。

需要安装 `langchain-aws` 库。


```bash pip
pip install langchain-aws
```

```bash uv
uv add langchain-aws
```



见[使用示例](/oss/integrations/retrievers/bedrock)。

```python
from langchain_aws import AmazonKnowledgeBasesRetriever
```

## 工具 {#tools}

### Amazon Bedrock AgentCore Browser {#amazon-bedrock-agentcore-browser}

>[Amazon Bedrock AgentCore Browser](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/browser-tool.html)
> 让智能体通过托管 Chrome 浏览器与网页交互，用于导航、提取内容和网页自动化。


```bash pip
pip install langchain-aws bedrock-agentcore playwright beautifulsoup4
```

```bash uv
uv add langchain-aws bedrock-agentcore playwright beautifulsoup4
```



见[使用示例](/oss/integrations/tools/bedrock_agentcore_browser)。

```python
from langchain.agents import create_agent
from langchain_aws.tools import create_browser_toolkit

# Create toolkit
toolkit, browser_tools = create_browser_toolkit(region="us-west-2")

# Use with an agent
agent = create_agent(model=llm, tools=browser_tools)
result = await agent.ainvoke(
    {"messages": [{"role": "user", "content": "Go to example.com and get the heading"}]},
    config={"configurable": {"thread_id": "session-1"}}
)

# Cleanup when done
await toolkit.cleanup()
```

### Amazon Bedrock AgentCore Code Interpreter {#amazon-bedrock-agentcore-code-interpreter}

>[Amazon Bedrock AgentCore Code Interpreter](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/code-interpreter-tool.html)
> 让智能体在安全的托管沙箱中执行 Python、JavaScript 和 TypeScript 代码，用于计算、数据分析和可视化。


```bash pip
pip install langchain-aws bedrock-agentcore
```

```bash uv
uv add langchain-aws bedrock-agentcore
```



见[使用示例](/oss/integrations/tools/bedrock_agentcore_code_interpreter)。

```python
from langchain.agents import create_agent
from langchain_aws.tools import create_code_interpreter_toolkit

# Create toolkit (async)
toolkit, code_tools = await create_code_interpreter_toolkit(region="us-west-2")

# Use with an agent
agent = create_agent(model=llm, tools=code_tools)
result = await agent.ainvoke(
    {"messages": [{"role": "user", "content": "Calculate factorial of 10"}]},
    config={"configurable": {"thread_id": "session-1"}}
)

# Cleanup when done
await toolkit.cleanup()
```

### Amazon 网络搜索 AgentCore {#amazon-bedrock-agentcore-web-search}

[Amazon Bedrock AgentCore Web Search](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/web-search-api.html)为智能体提供网页上的最新信息，每条结果都附带来源 URL。它使用 AWS 凭据进行身份验证，无需搜索服务的 API 密钥。默认情况下，工具包直接调用 Web Search API。


```bash pip
pip install langchain-aws bedrock-agentcore
```

```bash uv
uv add langchain-aws bedrock-agentcore
```



见[使用示例](/oss/integrations/tools/bedrock_agentcore_web_search)。

```python
from langchain.agents import create_agent
from langchain_aws.tools import create_web_search_toolkit

# The factory is synchronous. With no gateway argument, it calls the Web Search API.
toolkit, tools = create_web_search_toolkit(region="us-east-1")

try:
    agent = create_agent(model=llm, tools=tools)
    result = agent.invoke(
        {"messages": [{"role": "user", "content": "What changed in the most recent boto3 release?"}]}
    )
finally:
    toolkit.close()
```

## 沙箱 {#sandboxes}

<CardGroup cols={2}>
<Card title="AgentCoreSandbox" href="/oss/integrations/sandboxes/aws" cta="快速入门" icon="terminal" arrow rich>
适用于 Deep Agents 的 Amazon Bedrock AgentCore Code Interpreter 沙箱后端。
</Card>
</CardGroup>

## 图 {#graphs}

### Amazon Neptune {#amazon-neptune}

>[Amazon Neptune](https://aws.amazon.com/neptune/)
> 是一款高性能、无服务器的图数据库和分析服务，具备出色的可扩展性和可用性。

使用下方的 Cypher 和 SPARQL 集成需要安装 `langchain-aws` 库。


```bash pip
pip install langchain-aws
```

```bash uv
uv add langchain-aws
```



### Amazon Neptune 与 Cypher {#amazon-neptune-with-cypher}

见[使用示例](/oss/integrations/graphs/amazon_neptune_open_cypher)。

```python
from langchain_aws.graphs import NeptuneGraph
from langchain_aws.graphs import NeptuneAnalyticsGraph
from langchain_aws.chains import create_neptune_opencypher_qa_chain
```

### Amazon Neptune 与 SPARQL {#amazon-neptune-with-sparql}

```python
from langchain_aws.graphs import NeptuneRdfGraph
from langchain_aws.chains import create_neptune_sparql_qa_chain
```

## 记忆 {#memory}

### Amazon Bedrock AgentCore Memory {#amazon-bedrock-agentcore-memory}

>[Amazon Bedrock AgentCore Memory](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html)
> 为 LangGraph 智能体提供托管持久化能力，可跨会话管理对话历史和状态，并具备自动扩缩容和高可用性。


```bash pip
pip install langgraph-checkpoint-aws
```

```bash uv
uv add langgraph-checkpoint-aws
```



```python
from langgraph_checkpoint_aws import AgentCoreMemorySaver

# Create checkpointer
checkpointer = AgentCoreMemorySaver(
    memory_id="your-memory-id",
    region_name="us-west-2"
)

# Use with LangGraph
graph = workflow.compile(checkpointer=checkpointer)

# Invoke with thread_id and actor_id for conversation persistence
config = {
    "configurable": {
        "thread_id": "user-123",
        "actor_id": "my-agent"  # Required for AgentCore
    }
}
result = graph.invoke({"messages": []}, config)
```

主要功能：
- 托管基础设施，无需配置数据库
- 自动扩缩容和高可用性
- 通过 `actor_id` 隔离支持多个智能体
- 支持静态数据和传输中数据加密

### Amazon Bedrock AgentCore Memory Store {#amazon-bedrock-agentcore-memory-store}

>[Amazon Bedrock AgentCore Memory Store](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html)
> 为 LangGraph 智能体提供支持语义搜索的长期记忆，可跨会话存储和检索用户偏好、事实及已提取的记忆。

```python
from langgraph_checkpoint_aws import AgentCoreMemoryStore

# Initialize store for long-term memories
store = AgentCoreMemoryStore(memory_id="your-memory-id", region_name="us-west-2")

# Use in a pre-model hook to save and retrieve memories
def pre_model_hook(state, config, *, store):
    actor_id = config["configurable"]["actor_id"]
    thread_id = config["configurable"]["thread_id"]
    namespace = (actor_id, thread_id)

    # Save a message
    store.put(namespace, str(uuid.uuid4()), {"message": msg})

    # Search for relevant memories
    results = store.search(("preferences", actor_id), query="user preferences", limit=5)
    return {"model_input_messages": state["messages"]}
```

## 链 {#chains}

### Amazon Comprehend 内容审核链 {#amazon-comprehend-moderation-chain}

>[Amazon Comprehend](https://aws.amazon.com/comprehend/) 是一项自然语言处理（NLP）服务，
> 借助机器学习发现文本中的重要信息及其联系。


需要安装 `boto3` 和 `nltk` 库。


```bash pip
pip install boto3 nltk
```

```bash uv
uv add boto3 nltk
```


> [!WARNING]
>
> `langchain-experimental` 包不再维护。从 `langchain_experimental` 导入的示例可能已过时或损坏。请谨慎使用。




```python
from langchain_experimental.comprehend_moderation import AmazonComprehendModerationChain
```

## 运行时 {#runtime}

### Amazon Bedrock AgentCore Runtime {#amazon-bedrock-agentcore-runtime}

> [Amazon Bedrock AgentCore Runtime](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html)为 LangGraph 智能体提供托管的无服务器运行环境，内置可观测性，支持自动扩缩容，并可接入其他 AgentCore 服务。

部署需要分别安装两个软件包：`bedrock-agentcore` Python SDK 用于把编译好的图封装成运行时入口；AgentCore CLI 用于打包和部署项目。

安装 SDK：

```bash pip
pip install bedrock-agentcore
```

```bash uv
uv add bedrock-agentcore
```

把编译好的图封装成入口函数：

```python
from bedrock_agentcore.runtime import BedrockAgentCoreApp

app = BedrockAgentCoreApp()


@app.entrypoint
def agent_invocation(payload, context):
    prompt = payload["prompt"]
    if not isinstance(prompt, str):
        raise ValueError("prompt must be a string")

    # graph is your compiled LangGraph application
    result = graph.invoke({"messages": [{"role": "user", "content": prompt}]})
    return {"result": result["messages"][-1].content}


if __name__ == "__main__":
    app.run()
```

AgentCore CLI 通过 npm 发布，安装方式如下：

```bash
npm install -g @aws/agentcore
```

> [!NOTE]
>
> AgentCore CLI 要求 Node.js 20.12 或更高版本，Python 项目还需要 [uv](https://docs.astral.sh/uv/)。如果 `PATH` 上已经有 Python 版的 `agentcore` 命令，由于两者重名，原命令会遮蔽 npm 版。请先卸载 Python 版，再打开一个新的终端。

使用 LangChain 模板创建项目，再部署并调用智能体：

```bash
# Create a project
agentcore create --name MyAgent --template agent-python-langchain
cd MyAgent

# Run the agent locally
agentcore dev

# Deploy to AgentCore Runtime
agentcore deploy

# Invoke the deployed agent
agentcore invoke --runtime agent --payload '{"prompt": "Hello"}'
```

`agent-python-langchain` 模板会在 `app/agent/` 下生成一个用 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 构建的图，同时生成 `pyproject.toml` 和位于 `agentcore/` 下的 CDK 项目。

如果要部署自己编写的入口，请向项目添加一个空的 Python 运行时：

```bash
agentcore add runtime --name MyAgent --language python
```

将入口放在 `app/MyAgent/main.py`，并在同一目录放置 `pyproject.toml`，然后执行 `agentcore deploy`。每次运行 `dev`、`build` 或 `deploy` 时，CLI 都会读取代码并更新 `agentcore/agentcore.json`。

更多信息请参阅 [AgentCore CLI 入门](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-get-started-cli.html)。

`agent-python-langchain` 模板已声明追踪所需的依赖。如果使用自己编写的入口，必须在 `pyproject.toml` 中声明 AWS Distro for OpenTelemetry（ADOT），因为 AgentCore Runtime 会用 `opentelemetry-instrument` 启动入口。还应添加 LangChain 的插桩包，才能在 [CloudWatch 生成式 AI 可观测性](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-configure.html)中查看追踪：

```toml
[project]
dependencies = [
    "aws-opentelemetry-distro>=0.18.0",
    "opentelemetry-instrumentation-langchain>=0.55.0",
]
```

ADOT 启动时会自动发现插桩组件，智能体无需添加插桩代码。由 CLI 管理部署时，入口已经通过 `opentelemetry-instrument` 运行。若要在本地复现这一启动方式，可执行：

```bash
opentelemetry-instrument python main.py
```

更多信息请参阅[为 AgentCore 设置 LangGraph 遥测](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/supported-frameworks-langgraph.html)。
