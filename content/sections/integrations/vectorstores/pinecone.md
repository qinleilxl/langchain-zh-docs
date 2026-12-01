---
title: "Pinecone integration"
titleZh: "Pinecone 向量存储集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/pinecone"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Pinecone 向量存储。"
integration:
  name: PineconeVectorStore
  pypi: langchain-pinecone
  featured: true
  delete_by_id: true
  filtering: true
  search_by_vector: true
  search_with_score: false
  async_api: true
  passes_standard_tests: false
  multi_tenancy: false
  ids_in_add_documents: true
---

# Pinecone 向量存储集成

> [Pinecone](https://docs.pinecone.io/docs/overview) 是功能丰富的向量数据库。

本笔记本介绍如何使用 `Pinecone` 向量数据库的相关功能。

## 配置 {#setup}

要使用 `PineconeVectorStore`，请先安装合作伙伴提供的集成包，以及本笔记本用到的其他软件包。

```python
pip install -qU langchain langchain-pinecone langchain-openai
```

迁移提示：如果正从 `langchain_community.vectorstores` 的 Pinecone 实现迁移，可能需要先移除 `pinecone-client` v2 依赖再安装 `langchain-pinecone`，因为后者依赖 `pinecone-client` v6。

### 凭据 {#credentials}

注册 Pinecone 账号或登录现有账号，然后创建本笔记本使用的 API 密钥。

```python
import getpass
import os

from pinecone import Pinecone

if not os.getenv("PINECONE_API_KEY"):
    os.environ["PINECONE_API_KEY"] = getpass.getpass("Enter your Pinecone API key: ")

pinecone_api_key = os.environ.get("PINECONE_API_KEY")

pc = Pinecone(api_key=pinecone_api_key)
```

如需自动追踪模型调用，可以取消注释下方代码，设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

## 初始化 {#initialization}

初始化向量存储前，先连接到 Pinecone 索引。如果名为 `index_name` 的索引不存在，将新建该索引。

```python
from pinecone import ServerlessSpec

index_name = "langchain-test-index"  # change if desired

if not pc.has_index(index_name):
    pc.create_index(
        name=index_name,
        dimension=1536,
        metric="cosine",
        spec=ServerlessSpec(cloud="aws", region="us-east-1"),
    )

index = pc.Index(index_name)
```

```python
from langchain_openai import OpenAIEmbeddings

embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
```

```python
from langchain_pinecone import PineconeVectorStore

vector_store = PineconeVectorStore(index=index, embedding=embeddings)
```

## 管理向量存储 {#manage-vector-store}

创建向量存储后，就可以添加和删除其中的条目。

### 向向量存储添加条目 {#add-items-to-vector-store}

使用 `add_documents` 函数可向向量存储添加条目。

```python
from uuid import uuid4

from langchain_core.documents import Document

document_1 = Document(
    page_content="I had chocolate chip pancakes and scrambled eggs for breakfast this morning.",
    metadata={"source": "tweet"},
)

document_2 = Document(
    page_content="The weather forecast for tomorrow is cloudy and overcast, with a high of 62 degrees.",
    metadata={"source": "news"},
)

document_3 = Document(
    page_content="Building an exciting new project with LangChain - come check it out!",
    metadata={"source": "tweet"},
)

document_4 = Document(
    page_content="Robbers broke into the city bank and stole $1 million in cash.",
    metadata={"source": "news"},
)

document_5 = Document(
    page_content="Wow! That was an amazing movie. I can't wait to see it again.",
    metadata={"source": "tweet"},
)

document_6 = Document(
    page_content="Is the new iPhone worth the price? Read this review to find out.",
    metadata={"source": "website"},
)

document_7 = Document(
    page_content="The top 10 soccer players in the world right now.",
    metadata={"source": "website"},
)

document_8 = Document(
    page_content="LangGraph is the best framework for building stateful, agentic applications!",
    metadata={"source": "tweet"},
)

document_9 = Document(
    page_content="The stock market is down 500 points today due to fears of a recession.",
    metadata={"source": "news"},
)

document_10 = Document(
    page_content="I have a bad feeling I am going to get deleted :(",
    metadata={"source": "tweet"},
)

documents = [
    document_1,
    document_2,
    document_3,
    document_4,
    document_5,
    document_6,
    document_7,
    document_8,
    document_9,
    document_10,
]
uuids = [str(uuid4()) for _ in range(len(documents))]
vector_store.add_documents(documents=documents, ids=uuids)
```

### 从向量存储删除条目 {#delete-items-from-vector-store}

```python
vector_store.delete(ids=[uuids[-1]])
```

## 查询向量存储 {#query-vector-store}

创建向量存储并添加相关文档后，通常会在链或智能体运行时查询它。

### 直接查询 {#query-directly}

可以按以下方式执行简单的相似性搜索：

```python
results = vector_store.similarity_search(
    "LangChain provides abstractions to make working with LLMs easy",
    k=2,
    filter={"source": "tweet"},
)
for res in results:
    print(f"* {res.page_content} [{res.metadata}]")
```

#### 带分数的相似性搜索 {#similarity-search-with-score}

也可以搜索并同时返回分数：

```python
results = vector_store.similarity_search_with_score(
    "Will it be hot tomorrow?", k=1, filter={"source": "news"}
)
for res, score in results:
    print(f"* [SIM={score:3f}] {res.page_content} [{res.metadata}]")
```

#### 其他搜索方法 {#other-search-methods}

本笔记本未列出其他搜索方法（例如 MMR），完整列表请参阅 [API 参考](https://reference.langchain.com/python/langchain-pinecone/vectorstores/PineconeVectorStore)。

### 转换为检索器后查询 {#query-by-turning-into-retriever}

你也可以将向量存储转换为检索器，以便在链中使用。

```python
retriever = vector_store.as_retriever(
    search_type="similarity_score_threshold",
    search_kwargs={"k": 1, "score_threshold": 0.4},
)
retriever.invoke("Stealing from the bank is a crime", filter={"source": "news"})
```

## 用于检索增强生成 {#usage-for-retrieval-augmented-generation}

关于如何使用此向量存储实现检索增强生成（RAG），请参阅以下指南：

- [检索文档](/oss/deepagents/retrieval)
- [使用 LangChain 构建 RAG 应用](/oss/deepagents/rag)
- [智能体式 RAG](/oss/langgraph/agentic-rag)

---

## API 参考 {#api-reference}

有关所有功能和配置的详细说明，请参阅 [API 参考](https://reference.langchain.com/python/langchain-pinecone/vectorstores/PineconeVectorStore)。
