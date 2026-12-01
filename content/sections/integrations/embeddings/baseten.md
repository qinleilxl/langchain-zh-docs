---
title: "BasetenEmbeddings integration"
titleZh: "BasetenEmbeddings 集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/baseten"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 BasetenEmbeddings 嵌入模型。"
integration:
  name: BasetenEmbeddings
  pypi: langchain-baseten
---

# BasetenEmbeddings 集成

本页介绍如何使用 LangChain 接入 Baseten 嵌入模型。

## 概览 {#overview}

Baseten 提供面向生产应用的推理服务。其 API 基于 Baseten Inference Stack，为主流开源模型和自定义模型提供企业级性能和可靠性。可在 [Baseten 模型库](https://www.baseten.co/library/)查看模型。

## 配置 {#setup}

要使用 Baseten 嵌入模型，请注册 Baseten 账号，获取 API 密钥，然后安装 `langchain-baseten` 集成包。

**Baseten 嵌入模型仅支持专用部署。** 使用此集成前，必须从 [Baseten 嵌入模型库](https://www.baseten.co/library/tag/embedding)部署一个模型。

嵌入功能通过 Baseten 的 [Performance Client](https://www.baseten.co/blog/introducing-baseten-embeddings-inference-bei/)提升推理性能。安装集成包时会自动安装这一依赖。

### 凭据 {#credentials}

前往 [https://app.baseten.co](https://app.baseten.co) 注册 Baseten 账号并生成 API 密钥，然后设置 `BASETEN_API_KEY` 环境变量：

```python
import getpass
import os

if not os.getenv("BASETEN_API_KEY"):
    os.environ["BASETEN_API_KEY"] = getpass.getpass("Enter your Baseten API key: ")
```

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
```

### 安装 {#installation}

LangChain 的 Baseten 集成由 `langchain-baseten` 包提供：

```python
pip install -qU langchain-baseten
```

## 实例化 {#instantiation}

使用已部署模型的 URL 实例化嵌入对象：

```python
from langchain_baseten import BasetenEmbeddings

embeddings = BasetenEmbeddings(
    model_url="https://model-<id>.api.baseten.co/environments/production/sync",  # Your model URL
    api_key="your-api-key",  # Or set BASETEN_API_KEY env var
)
```

## 索引与检索 {#indexing-and-retrieval}

检索增强生成（RAG）流程通常使用嵌入模型为数据建立索引，也用它生成后续检索所用的查询向量。详细步骤见 [RAG 教程](/oss/deepagents/rag)。

下面使用前面初始化的 `embeddings` 对象建立索引并执行检索。本例会把一份示例文档存入 `InMemoryVectorStore`，再从中检索这份文档。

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

向量存储和检索器在底层分别调用 `embeddings.embed_documents(...)` 和 `embeddings.embed_query(...)`，为 `from_texts` 写入的文本和检索时传给 `invoke` 的查询生成嵌入。

也可以根据需要直接调用这些方法来获取嵌入。

### 嵌入单条文本 {#embed-single-texts}

使用 `embed_query` 为单条文本或单份文档生成嵌入：

```python
single_vector = embeddings.embed_query(text)
print(str(single_vector)[:100])  # Show the first 100 characters of the vector
```

```text
[0.013201533816754818, 0.02222288027405739, -0.036066457629203796, 0.027374643832445145, -0.01692997
```

### 嵌入多条文本 {#embed-multiple-texts}

使用 `embed_documents` 为多条文本生成嵌入：

```python
text2 = (
    "LangGraph is a library for building stateful, multi-actor applications with LLMs"
)
two_vectors = embeddings.embed_documents([text, text2])
for vector in two_vectors:
    print(str(vector)[:100])  # Show the first 100 characters of the vector
```

```text
[0.013201533816754818, 0.02222288027405739, -0.036066457629203796, 0.027374643832445145, -0.01692997
[0.018247194588184357, 0.007369577884674072, -0.005529594141989946, 0.022589316591620445, -0.0699259
```

---
