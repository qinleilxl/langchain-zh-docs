---
title: "MongoDB Atlas"
titleZh: "MongoDB Atlas 检索器集成"
source: "https://docs.langchain.com/oss/python/integrations/retrievers/mongodb_atlas"
status: "translated"
descriptionZh: "使用 LangChain Python 集成 MongoDBAtlasHybridSearchRetriever。"
integration:
  name: MongoDBAtlas
  pypi: langchain-mongodb
---

# MongoDB Atlas 检索器集成

> [MongoDB Atlas](https://www.mongodb.com/docs/atlas/) 是全托管的云数据库，可在 AWS、Azure 和 GCP 上使用。它在 MongoDB 文档数据上原生支持向量搜索、全文搜索（BM25）和混合搜索。

`MongoDBAtlasHybridSearchRetriever` 使用倒数排名融合（RRF）结合向量搜索和全文搜索，返回 Atlas 集合中相关性最高的文档。如果需要在没有向量索引的情况下检索关键词，`MongoDBAtlasFullTextSearchRetriever` 会使用 Atlas Search 的 Lucene（BM25）分析器。

这两个检索器都继承自 `BaseRetriever`，由 `langchain-mongodb` 包提供。你也可以调用 `.as_retriever()`，将 [MongoDB Atlas 向量存储](/oss/integrations/vectorstores/mongodb_atlas)转换为检索器。需要混合搜索或纯全文搜索时，请使用对应的专用检索器类。

本指南介绍如何开始使用 MongoDB Atlas [检索器](/oss/deepagents/retrieval)。有关 `MongoDBAtlasHybridSearchRetriever` 所有功能和配置的详细说明，请参阅 [API 参考](https://reference.langchain.com/python/langchain-mongodb/retrievers/MongoDBAtlasHybridSearchRetriever)。

## 准备工作 {#setup}

需要一个正在运行且已启用 Atlas Search 的 MongoDB Atlas 集群。如果还没有集群，请在 [Atlas 界面](https://www.mongodb.com/cloud/atlas/register)中创建。

`MongoDBAtlasHybridSearchRetriever` 要求目标集合上有两个搜索索引：

- 用于语义召回的**向量搜索索引**
- 用于关键词召回的**全文搜索索引**

请参阅下方的[创建索引](#create-indexes)，也可以在 Atlas 界面中手动创建这些索引。

如果希望自动追踪各次查询，请设置 [LangSmith](/langsmith/home) API 密钥：

```python
import getpass
import os

os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

安装 `langchain-mongodb`。下方示例也会使用 Voyage AI 嵌入：

```bash pip
pip install -qU langchain-mongodb langchain-voyageai
```

```bash uv
uv add langchain-mongodb langchain-voyageai
```

### 配置 {#configure}

设置 Atlas 连接字符串并获取集合句柄：

```python
import getpass
import os

from pymongo import MongoClient

if not os.environ.get("MONGODB_ATLAS_URI"):
    os.environ["MONGODB_ATLAS_URI"] = getpass.getpass("Enter your MongoDB Atlas URI: ")

client = MongoClient(os.environ["MONGODB_ATLAS_URI"])
collection = client["<db_name>"]["<collection_name>"]
```

### 创建索引 {#create-indexes}

使用混合搜索之前，请在集合上创建向量搜索索引和全文搜索索引。将 `dimensions` 设为嵌入模型对应的维度（`voyage-4-lite` 为 1024）：

```python
from langchain_mongodb import MongoDBAtlasVectorSearch
from langchain_mongodb.index import create_fulltext_search_index
from langchain_voyageai import VoyageAIEmbeddings  # swap in any embeddings class

embeddings = VoyageAIEmbeddings(model="voyage-4-lite")

vector_store = MongoDBAtlasVectorSearch(
    collection=collection,
    embedding=embeddings,
    index_name="vector_index",
)

# Create the vector search index (runs asynchronously on Atlas)
vector_store.create_vector_search_index(
    dimensions=1024,
    wait_until_complete=60,
)

# Create the full-text search index on the text field
create_fulltext_search_index(
    collection=collection,
    field="text",
    index_name="search_index",
    wait_until_complete=60,
)
```

有关更多索引选项，请参阅 [MongoDB Atlas 向量存储](/oss/integrations/vectorstores/mongodb_atlas)指南。

## 实例化 {#instantiation}

### 混合搜索 {#hybrid-search}

`MongoDBAtlasHybridSearchRetriever` 使用 RRF 融合向量与关键词搜索结果。增大 `vector_penalty` 或 `fulltext_penalty` 会降低对应搜索通道的权重：

```python
from langchain_mongodb.retrievers import MongoDBAtlasHybridSearchRetriever

retriever = MongoDBAtlasHybridSearchRetriever(
    vectorstore=vector_store,
    search_index_name="search_index",
    k=5,
    vector_penalty=60.0,
    fulltext_penalty=60.0,
)
```

### 全文搜索 {#full-text-search}

`MongoDBAtlasFullTextSearchRetriever` 执行 BM25 关键词搜索，无需向量索引：

```python
from langchain_mongodb.retrievers import MongoDBAtlasFullTextSearchRetriever

ft_retriever = MongoDBAtlasFullTextSearchRetriever(
    collection=collection,
    search_index_name="search_index",
    search_field="text",
    k=5,
)
```

## 使用方法 {#usage}

```python
docs = retriever.invoke("What is MongoDB Atlas?")
```

## 在链中使用 {#use-within-a-chain}

```python
from langchain_anthropic import ChatAnthropic
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough

prompt = ChatPromptTemplate.from_template(
    "Answer the question based only on the following context:\n\n{context}\n\nQuestion: {question}"
)

llm = ChatAnthropic(model="claude-sonnet-4-6")

chain = (
    {"context": retriever, "question": RunnablePassthrough()}
    | prompt
    | llm
    | StrOutputParser()
)

chain.invoke("What is MongoDB Atlas?")
```

## API 参考 {#api-reference}

有关 `MongoDBAtlasHybridSearchRetriever` 所有功能和配置的详细说明，请参阅 [API 参考](https://reference.langchain.com/python/langchain-mongodb/retrievers/MongoDBAtlasHybridSearchRetriever)。

有关全文搜索，请参阅 [`MongoDBAtlasFullTextSearchRetriever`](https://reference.langchain.com/python/langchain-mongodb/retrievers/MongoDBAtlasFullTextSearchRetriever)。
