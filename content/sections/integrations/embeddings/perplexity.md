---
title: "PerplexityEmbeddings integration"
titleZh: "PerplexityEmbeddings 集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/perplexity"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Perplexity 的嵌入模型。"
integration:
  name: PerplexityEmbeddings
  featured: true
  pypi: langchain-perplexity
---

# PerplexityEmbeddings 集成

本页介绍如何使用 LangChain 接入 Perplexity 嵌入模型。有关 `PerplexityEmbeddings` 的功能和配置选项，请参阅 [API 参考](https://reference.langchain.com/python/langchain-perplexity/embeddings/PerplexityEmbeddings)。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 本地运行 | 支持 Python | 软件包下载量 | 最新版本 |
|:---|:---|:---:|:---:|:---:|:---:|
| [`PerplexityEmbeddings`](https://reference.langchain.com/python/langchain-perplexity/embeddings/PerplexityEmbeddings) | [`langchain-perplexity`](https://github.com/langchain-ai/langchain/tree/master/libs/partners/perplexity) | ❌ | ✅ | ![PyPI 下载量](https://img.shields.io/pypi/dm/langchain-perplexity?style=flat-square&label=%20) | ![PyPI 版本](https://img.shields.io/pypi/v/langchain-perplexity?style=flat-square&label=%20) |

## 配置 {#setup}

要使用 Perplexity 嵌入模型，请注册 Perplexity 账号，获取 API 密钥，然后安装 `langchain-perplexity` 集成包。

### 凭据 {#credentials}

前往 [Perplexity API 密钥页面](https://www.perplexity.ai/account/api/keys) 注册 API 并生成密钥，然后设置 `PPLX_API_KEY`（或 `PERPLEXITY_API_KEY`）环境变量：

```python
import getpass
import os

if not os.getenv("PPLX_API_KEY"):
    os.environ["PPLX_API_KEY"] = getpass.getpass("Enter your Perplexity API key: ")
```

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
```

### 安装 {#installation}

LangChain 的 Perplexity 集成由 `langchain-perplexity` 包提供：

```python
pip install -qU langchain-perplexity
```

## 实例化 {#instantiation}

现在可以实例化模型，生成嵌入：

```python
from langchain_perplexity import PerplexityEmbeddings

embeddings = PerplexityEmbeddings(
    model="pplx-embed-v1-4b",
    # api_key="...",       # if you prefer to pass the key explicitly
    # request_timeout=60,
    # max_retries=6,
)
```

可用模型包括 `pplx-embed-v1-4b`（默认）和 `pplx-embed-v1-0.6b`。最新模型列表和输出维度见 [Perplexity 嵌入 API 参考](https://docs.perplexity.ai/api-reference/embeddings-post)。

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

### 异步使用 {#async-usage}

`PerplexityEmbeddings` 也提供异步方法：

```python
single_vector = await embeddings.aembed_query(text)
two_vectors = await embeddings.aembed_documents([text, text2])
```

> [!NOTE]
> Perplexity 返回经过 Base64 编码的有符号 int8 嵌入。`PerplexityEmbeddings` 将其解码为 `list[float]`，其中各元素的范围是 `[-128, 127]`。解码保留了 API 量化输出的数值大小，不做单位长度归一化并不会影响余弦相似度。

---

## API 参考 {#api-reference}

有关 `PerplexityEmbeddings` 的功能和配置选项，请参阅 [LangChain API 参考](https://reference.langchain.com/python/langchain-perplexity/embeddings/PerplexityEmbeddings)和 [Perplexity 嵌入 API 文档](https://docs.perplexity.ai/api-reference/embeddings-post)。
