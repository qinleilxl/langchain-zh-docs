---
title: "AzureOpenAIEmbeddings integration"
titleZh: "AzureOpenAIEmbeddings 集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/azure_openai"
status: "translated"
descriptionZh: "使用 LangChain 接入 AzureOpenAIEmbeddings 嵌入模型。"
integration:
  name: AzureOpenAIEmbeddings
  featured: true
  pypi: langchain-openai
---

# AzureOpenAIEmbeddings 集成

本页介绍如何在 LangChain 中使用 Azure OpenAI 嵌入模型。有关 `AzureOpenAIEmbeddings` 的功能和配置选项，请参阅 [API 参考](https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings)。

## 配置 {#setup}

要访问 Azure OpenAI 嵌入模型，需要创建 Azure 帐号、获取 API 密钥，并安装 `langchain-openai` 集成包。

### 凭据 {#credentials}

你需要先部署一个 Azure OpenAI 实例。请按此[指南](https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/create-resource?pivots=web-portal)在 Azure 门户部署。

实例运行后，请确认已取得实例名称和密钥。可在 Azure 门户的实例页面中，打开“密钥和终结点”（Keys and Endpoint）找到密钥。

```bash
AZURE_OPENAI_ENDPOINT=<YOUR API ENDPOINT>
AZURE_OPENAI_API_KEY=<YOUR_KEY>
AZURE_OPENAI_API_VERSION="2024-02-01"
```

```python
import getpass
import os

if not os.getenv("AZURE_OPENAI_API_KEY"):
    os.environ["AZURE_OPENAI_API_KEY"] = getpass.getpass(
        "Enter your AzureOpenAI API key: "
    )
```

要自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
```

### 安装 {#installation}

LangChain 的 Azure OpenAI 集成位于 `langchain-openai` 包中：

```bash pip
pip install -qU langchain-openai
```

```bash uv
uv add langchain-openai
```

## 实例化 {#instantiation}

使用 Entra ID、API 密钥或环境变量创建嵌入模型：


<details>
<summary>Entra ID（推荐）</summary>

```bash
pip install azure-identity
```

```python
from azure.identity import DefaultAzureCredential, get_bearer_token_provider
from langchain_openai import AzureOpenAIEmbeddings

token_provider = get_bearer_token_provider(
    DefaultAzureCredential(),
    "https://cognitiveservices.azure.com/.default",
)

embeddings = AzureOpenAIEmbeddings(
    azure_deployment="text-embedding-3-small",  # your Azure deployment name
    api_version="2025-04-01-preview",
    azure_ad_token_provider=token_provider,
)

vector = embeddings.embed_query("LangChain makes agents easy.")
```

</details>


<details>
<summary>API 密钥</summary>

```python
from langchain_openai import AzureOpenAIEmbeddings

embeddings = AzureOpenAIEmbeddings(
    azure_deployment="text-embedding-3-small",  # your Azure deployment name
    api_version="2025-04-01-preview",
    azure_endpoint="https://YOUR-RESOURCE-NAME.openai.azure.com/",
    api_key="your-azure-api-key",
)

vector = embeddings.embed_query("LangChain makes agents easy.")
```

</details>


<details>
<summary>环境变量</summary>

```python
from langchain_openai import AzureOpenAIEmbeddings

embeddings = AzureOpenAIEmbeddings(
    model="text-embedding-3-large",
    # dimensions: Optional[int] = None, # Can specify dimensions with new text-embedding-3 models
    # azure_endpoint="https://<your-endpoint>.openai.azure.com/", If not provided, will read env variable AZURE_OPENAI_ENDPOINT
    # api_key=... # Can provide an API key directly. If missing read env variable AZURE_OPENAI_API_KEY
    # openai_api_version=..., # If not provided, will read env variable AZURE_OPENAI_API_VERSION
)
```

</details>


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
[-0.0011676070280373096, 0.007125577889382839, -0.014674457721412182, -0.034061674028635025, 0.01128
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
[-0.0011966148158535361, 0.007160289213061333, -0.014659193344414234, -0.03403077274560928, 0.011280
[-0.005595256108790636, 0.016757294535636902, -0.011055258102715015, -0.031094247475266457, -0.00363
```

---

## API 参考 {#api-reference}

有关 `AzureOpenAIEmbeddings` 的功能和配置选项，请参阅 [API 参考](https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings)。
