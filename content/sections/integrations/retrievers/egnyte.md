---
title: "EgnyteRetriever"
titleZh: "EgnyteRetriever 集成"
source: "https://docs.langchain.com/oss/python/integrations/retrievers/egnyte"
status: "translated"
descriptionZh: ""
integration:
  name: EgnyteRetriever
  pypi: egnyte-langchain-connector
---

# EgnyteRetriever 集成

本指南介绍如何开始使用 Egnyte [检索器](/oss/deepagents/retrieval)。有关 `EgnyteRetriever` 所有功能和配置的详细说明，请参阅 [API 参考](https://github.com/egnyte/egnyte-langchain-connector)。

## 概览 {#overview}

`EgnyteRetriever` 类将语义搜索与关键词搜索相结合，帮助你在 Egnyte 中搜索和检索文档。该检索器完全符合 LangChain 标准，支持同步和异步操作。

### 集成详情 {#integration-details}

使用自有数据（即为自定义文档语料库建立索引并搜索）：

| 检索器 | 自托管 | 云服务 | 软件包 |
| :--- | :--- | :---: | :---: |
| [EgnyteRetriever](https://github.com/egnyte/egnyte-langchain-connector) | ❌ | ✅ | `egnyte-langchain-connector` |

## 准备工作 {#setup}

使用 Egnyte 软件包前，请准备以下内容：

* **Egnyte 账号：**如果还不是 Egnyte 客户，或者希望在生产 Egnyte 实例之外测试，可以使用[免费开发者账号](https://developers.egnyte.com/member/register)。
* **Egnyte 应用：**在[开发者控制台](https://developers.egnyte.com/)中配置应用，并启用相应的权限范围。
* 应用必须由管理员启用。对于免费开发者账号，管理员就是该账号的注册人。

### 凭据 {#credentials}

此处示例使用 Egnyte 用户令牌进行 Bearer 令牌认证。要生成用户令牌：

1. 在 [Egnyte 开发者注册页](https://developers.egnyte.com/member/register)注册开发者账号。
2. 按照[公共 API 认证指南](https://developers.egnyte.com/docs/read/Public_API_Authentication)生成用户令牌。
3. **重要：**生成令牌时请使用 `Egnyte.ai` 权限范围。

```python
import getpass
import os

egnyte_user_token = getpass.getpass("Enter your Egnyte User Token: ")
domain = input("Enter your Egnyte domain (e.g., company.egnyte.com): ")
```

如果希望自动追踪各次查询，可以取消下方的注释并设置 [LangSmith](https://docs.langchain.com/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

此检索器由 `egnyte-langchain-connector` 包提供：

```bash
pip install -qU egnyte-langchain-connector
```

```output
Note: you may need to restart the kernel to use updated packages.
```

## 实例化 {#instantiation}

现在可以实例化检索器：

```python
from langchain_egnyte import EgnyteRetriever

retriever = EgnyteRetriever(domain=domain, k=100)
```

## 使用方法 {#usage}

### 基本搜索 {#basic-search}

```python
query = "machine learning policies"

documents = retriever.invoke(query, egnyte_user_token=egnyte_user_token)

for doc in documents:
    print(f"Title: {doc.metadata.get('title', 'N/A')}")
    print(f"Content: {doc.page_content[:200]}...")
    print("---")
```

### 使用选项进行高级搜索 {#advanced-search-with-options}

如需更精细地搜索，可以使用 `EgnyteSearchOptions` 按文件夹路径、日期范围等条件筛选结果：

```python
from langchain_egnyte import EgnyteRetriever, EgnyteSearchOptions

search_options = EgnyteSearchOptions(
    limit=50,
    folderPath="/policies",
    excludeFolderPaths=["/temp", "/archive"],
    createdAfter=1640995200000,  # Unix timestamp in milliseconds (Jan 1, 2022)
    createdBefore=1672531200000  # Unix timestamp in milliseconds (Jan 1, 2023)
)

retriever = EgnyteRetriever(
    domain=domain,
    k=50,
    search_options=search_options
)

documents = retriever.invoke(
    "compliance requirements",
    egnyte_user_token=egnyte_user_token
)
```

### 异步用法 {#async-usage}

检索器支持异步操作：

```python
import asyncio

async def search_async():
    documents = await retriever.ainvoke(
        "data privacy guidelines",
        egnyte_user_token=egnyte_user_token
    )
    return documents

# Run async search
documents = asyncio.run(search_async())
```

### 批量操作 {#batch-operations}

你可以批量处理多个查询：

```python
queries = [
    "security policies",
    "employee handbook",
    "compliance guidelines"
]

# Synchronous batch
results = retriever.batch(
    queries,
    config={"configurable": {"egnyte_user_token": egnyte_user_token}}
)

# Asynchronous batch
results = await retriever.abatch(
    queries,
    config={"configurable": {"egnyte_user_token": egnyte_user_token}}
)
```

## 作为智能体工具使用 {#use-as-an-agent-tool}

和其他检索器一样，EgnyteRetriever 可以作为工具添加到 LangGraph 智能体中。

```python
from langchain_classic import hub
from langchain_classic.agents import AgentExecutor, create_openai_tools_agent
from langchain_classic.tools.retriever import create_retriever_tool
from langchain_openai import ChatOpenAI

retriever = EgnyteRetriever(domain=domain, k=50)

egnyte_search_tool = create_retriever_tool(
    retriever,
    "egnyte_search_tool",
    "This tool searches Egnyte and retrieves documents that match the search criteria using hybrid search"
)

tools = [egnyte_search_tool]

prompt = hub.pull("hwchase17/openai-tools-agent")
llm = ChatOpenAI(temperature=0)

agent = create_openai_tools_agent(llm, tools, prompt)
agent_executor = AgentExecutor(agent=agent, tools=tools)

result = agent_executor.invoke({
    "input": "Find all documents related to data privacy policies"
})

print(result['output'])
```

---

## API 参考 {#api-reference}

要详细了解 `EgnyteRetriever` 的所有功能和配置，请访问 [GitHub 仓库](https://github.com/egnyte/egnyte-langchain-connector)。

## 获取帮助 {#help}

如有问题，请查阅 [Egnyte 开发者文档](https://developers.egnyte.com/)或联系 Egnyte 开发者社区。
