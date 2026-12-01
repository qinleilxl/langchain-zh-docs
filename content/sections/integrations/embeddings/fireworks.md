---
title: "FireworksEmbeddings integration"
titleZh: "FireworksEmbeddings 集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/fireworks"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 FireworksEmbeddings 嵌入模型。"
integration:
  name: FireworksEmbeddings
  pypi: langchain-fireworks
---

# FireworksEmbeddings 集成

本页介绍如何使用 LangChain 接入 Fireworks 嵌入模型。有关 `FireworksEmbeddings` 的功能和配置选项，请参阅 [API 参考](https://reference.langchain.com/python/langchain-fireworks/embeddings/FireworksEmbeddings)。

## 配置 {#setup}

要使用 Fireworks 嵌入模型，请注册 Fireworks 账号，获取 API 密钥，然后安装 `langchain-fireworks` 集成包。

### 凭据 {#credentials}

前往 [fireworks.ai](https://fireworks.ai/) 注册 Fireworks 账号并生成 API 密钥，然后设置 `FIREWORKS_API_KEY` 环境变量：

```python
import getpass
import os

if not os.getenv("FIREWORKS_API_KEY"):
    os.environ["FIREWORKS_API_KEY"] = getpass.getpass("Enter your Fireworks API key: ")
```

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
```

### 安装 {#installation}

LangChain 的 Fireworks 集成由 `langchain-fireworks` 包提供：

```python
pip install -qU langchain-fireworks
```

## 实例化 {#instantiation}

现在可以实例化模型，生成嵌入：

```python
from langchain_fireworks import FireworksEmbeddings

embeddings = FireworksEmbeddings(
    model="nomic-ai/nomic-embed-text-v1.5",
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
[0.01666259765625, 0.011688232421875, -0.1181640625, -0.10205078125, 0.05438232421875, -0.0890502929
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
[0.016632080078125, 0.01165008544921875, -0.1181640625, -0.10186767578125, 0.05438232421875, -0.0890
[-0.02667236328125, 0.036651611328125, -0.1630859375, -0.0904541015625, -0.022430419921875, -0.09545
```

---

## API 参考 {#api-reference}

有关 `FireworksEmbeddings` 的功能和配置选项，请参阅 [API 参考](https://reference.langchain.com/python/langchain-fireworks/embeddings/FireworksEmbeddings)。
