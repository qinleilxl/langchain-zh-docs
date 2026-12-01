---
title: "OpenAIEmbeddings integration"
titleZh: "OpenAIEmbeddings 集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/openai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 OpenAIEmbeddings 嵌入模型。"
integration:
  name: OpenAIEmbeddings
  featured: true
  pypi: langchain-openai
---

# OpenAIEmbeddings 集成

本页介绍如何在 LangChain 中使用 OpenAI 嵌入模型。有关 `OpenAIEmbeddings` 的功能和配置选项，请参阅 [API 参考](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings)。

## 配置 {#setup}

要访问 OpenAI 嵌入模型，需要创建 OpenAI 帐号、获取 API 密钥，并安装 `langchain-openai` 集成包。

### 凭据 {#credentials}

前往 [platform.openai.com](https://platform.openai.com) 注册 OpenAI 帐号并生成 API 密钥，然后设置 `OPENAI_API_KEY` 环境变量：

```python
import getpass
import os

if not os.getenv("OPENAI_API_KEY"):
    os.environ["OPENAI_API_KEY"] = getpass.getpass("Enter your OpenAI API key: ")
```

如果请求经由代理或服务模拟器转发，可以通过环境变量设置基础 URL，而不必传入 `base_url`。按以下顺序解析，以第一个匹配项为准：

1. 显式传入的关键字参数 `base_url`（或 `openai_api_base`）。
2. `OPENAI_API_BASE`：LangChain 在初始化时读取。
3. `OPENAI_BASE_URL`：底层 `openai` SDK 客户端读取。

要自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
```

### 安装 {#installation}

LangChain 的 OpenAI 集成位于 `langchain-openai` 包中：

```python
pip install -qU langchain-openai
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成对话补全：

```python
from langchain_openai import OpenAIEmbeddings

embeddings = OpenAIEmbeddings(
    model="text-embedding-3-large",
    # With the `text-embedding-3` class
    # of models, you can specify the size
    # of the embeddings you want returned.
    # dimensions=1024
)
```

> [!INFO]
>
> **Azure OpenAI v1 API 支持**
>
> 从 `langchain-openai>=1.0.1` 起，`OpenAIEmbeddings` 可通过新的 [v1 API](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/api-version-lifecycle?tabs=python#next-generation-api-1) 直接使用 Azure OpenAI 端点，包括使用 Microsoft Entra ID 认证。详情见下文的[与 Azure OpenAI 搭配使用](#using-with-azure-openai)。


## 索引与检索 {#indexing-and-retrieval}

检索增强生成（RAG）流程通常使用嵌入模型对数据建立索引，并在之后检索数据。更详细的说明见 [RAG 教程](/oss/deepagents/rag)。

下面使用前面初始化的 `embeddings` 对象对数据建立索引并执行检索。本例将在 `InMemoryVectorStore` 中索引并检索一份示例文档。

```python
# Create a vector store with a sample text
from langchain_core.vectorstores import InMemoryVectorStore

text = "LangChain is the framework for building context-aware reasoning applications"

vectorstore = InMemoryVectorStore.from_texts(
    [text],
    embedding=embeddings,
)

# Use the vectorstore as a retriever
retriever = vectorstore.as_retriever()

# Retrieve the most similar text
retrieved_documents = retriever.invoke("What is LangChain?")

# show the retrieved document's content
retrieved_documents[0].page_content
```

```text
'LangChain is the framework for building context-aware reasoning applications'
```

## 直接使用 {#direct-usage}

向量存储和检索器在底层分别调用 `embeddings.embed_documents(...)` 和 `embeddings.embed_query(...)`，为 `from_texts` 操作和检索时的 `invoke` 操作所用的文本生成嵌入。

也可以根据需要直接调用这些方法来获取嵌入。

### 嵌入单条文本 {#embed-single-texts}

使用 `embed_query` 嵌入单条文本或单份文档：

```python
single_vector = embeddings.embed_query(text)
print(str(single_vector)[:100])  # Show the first 100 characters of the vector
```

```text
[-0.019276829436421394, 0.0037708976306021214, -0.03294256329536438, 0.0037671267054975033, 0.008175
```

### 嵌入多条文本 {#embed-multiple-texts}

使用 `embed_documents` 嵌入多条文本：

```python
text2 = (
    "LangGraph is a library for building stateful, multi-actor applications with LLMs"
)
two_vectors = embeddings.embed_documents([text, text2])
for vector in two_vectors:
    print(str(vector)[:100])  # Show the first 100 characters of the vector
```

```text
[-0.019260549917817116, 0.0037612367887049913, -0.03291035071015358, 0.003757466096431017, 0.0082049
[-0.010181212797760963, 0.023419594392180443, -0.04215526953339577, -0.001532090245746076, -0.023573
```

## 与 Azure OpenAI 搭配使用 {#using-with-azure-openai}

> [!INFO]
>
> **Azure OpenAI v1 API 支持**
>
> 从 `langchain-openai>=1.0.1` 起，`OpenAIEmbeddings` 可通过新的 [v1 API](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/api-version-lifecycle?tabs=python#next-generation-api-1) 直接使用 Azure OpenAI 端点。无论嵌入模型托管在 OpenAI 还是 Azure，都可以用同一种方式调用。
>
> 如需使用传统的 Azure 专用实现，请继续使用 [`AzureOpenAIEmbeddings`](/oss/integrations/embeddings/azure_openai)。


### 使用 API 密钥调用 Azure OpenAI v1 API {#using-azure-openai-v1-api-with-api-key}

要搭配使用 `OpenAIEmbeddings` 和 Azure OpenAI，请将 `base_url` 设为 Azure 端点，并在末尾添加 `/openai/v1/`：

```python
from langchain_openai import OpenAIEmbeddings

embeddings = OpenAIEmbeddings(
    model="text-embedding-3-large",  # Your Azure deployment name
    base_url="https://{your-resource-name}.openai.azure.com/openai/v1/",
    api_key="your-azure-api-key"
)

# Use as normal
vector = embeddings.embed_query("Hello world")
```

### 使用 Microsoft Entra ID 连接 Azure OpenAI {#using-azure-openai-with-microsoft-entra-id}

v1 API 原生支持 [Microsoft Entra ID](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/managed-identity) 认证，并会自动刷新令牌。向 `api_key` 参数传入一个用于获取令牌的可调用对象：

```python
from azure.identity import DefaultAzureCredential, get_bearer_token_provider
from langchain_openai import OpenAIEmbeddings

# Create a token provider that handles automatic refresh
token_provider = get_bearer_token_provider(
    DefaultAzureCredential(),
    "https://cognitiveservices.azure.com/.default"
)

embeddings = OpenAIEmbeddings(
    model="text-embedding-3-large",  # Your Azure deployment name
    base_url="https://{your-resource-name}.openai.azure.com/openai/v1/",
    api_key=token_provider  # Callable that handles token refresh
)

# Use as normal
vectors = embeddings.embed_documents(["Hello", "World"])
```

> [!TIP]
>
> **安装要求**
>
> 要使用 Microsoft Entra ID 认证，请安装 Azure Identity 库：
>
> ```bash
> pip install azure-identity
> ```
>


使用异步函数时，也可以向 `api_key` 参数传入一个用于获取令牌的可调用对象。
此时必须从 `azure.identity.aio` 导入 DefaultAzureCredential：


```python
from azure.identity.aio import DefaultAzureCredential
from langchain_openai import OpenAIEmbeddings

credential = DefaultAzureCredential()

embeddings_async = OpenAIEmbeddings(
    model="text-embedding-3-large",
    api_key=credential
)

# Use async methods when using async callable
vectors = await embeddings_async.aembed_documents(["Hello", "World"])

```


> [!NOTE]
>
> 当 API 密钥使用异步可调用对象时，必须调用异步方法（`aembed_query`、`aembed_documents`）。调用同步方法会报错。


---

## API 参考 {#api-reference}

有关 `OpenAIEmbeddings` 的功能和配置选项，请参阅 [API 参考](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings)。
