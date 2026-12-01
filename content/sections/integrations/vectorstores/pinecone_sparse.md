---
title: "Pinecone (Sparse) integration"
titleZh: "Pinecone 稀疏向量存储集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/pinecone_sparse"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Pinecone 稀疏 向量存储。"
integration:
  name: Pinecone (Sparse)
  pypi: langchain-pinecone
---

# Pinecone 稀疏向量存储集成

> [Pinecone](https://docs.pinecone.io/docs/overview) 是功能丰富的向量数据库。

本笔记本介绍如何使用 `Pinecone` 向量数据库的相关功能。

## 配置 {#setup}

要使用 `PineconeSparseVectorStore`，请先安装合作伙伴提供的集成包，以及本笔记本用到的其他软件包。

```python
pip install -qU "langchain-pinecone==0.2.5"
```

```text
WARNING: pinecone 6.0.2 does not provide the extra 'async'

```

### 凭据 {#credentials}

注册 Pinecone 账号或登录现有账号，然后创建本笔记本使用的 API 密钥。

```python
import os
from getpass import getpass

from pinecone import Pinecone

# get API key at app.pinecone.io
os.environ["PINECONE_API_KEY"] = os.getenv("PINECONE_API_KEY") or getpass(
    "Enter your Pinecone API key: "
)

# initialize client
pc = Pinecone()
```

```text
Enter your Pinecone API key: ··········
```

## 初始化 {#initialization}

初始化向量存储前，先连接到 Pinecone 索引。如果名为 index_name 的索引不存在，将自动创建。

```python
from pinecone import AwsRegion, CloudProvider, Metric, ServerlessSpec

index_name = "langchain-sparse-vector-search"  # change if desired
model_name = "pinecone-sparse-english-v0"

if not pc.has_index(index_name):
    pc.create_index_for_model(
        name=index_name,
        cloud=CloudProvider.AWS,
        region=AwsRegion.US_EAST_1,
        embed={
            "model": model_name,
            "field_map": {"text": "chunk_text"},
            "metric": Metric.DOTPRODUCT,
        },
    )

index = pc.Index(index_name)
print(f"Index `{index_name}` host: {index.config.host}")
```

```text
Index `langchain-sparse-vector-search` host: https://langchain-sparse-vector-search-yrrgefy.svc.aped-4627-b74a.pinecone.io
```

这里使用 [`pinecone-sparse-english-v0`](https://docs.pinecone.io/models/pinecone-sparse-english-v0) 作为稀疏嵌入模型，初始化方式如下：

```python
from langchain_pinecone.embeddings import PineconeSparseEmbeddings

sparse_embeddings = PineconeSparseEmbeddings(model=model_name)
```

Pinecone 索引和嵌入模型都已就绪，现在可以在 LangChain 中初始化稀疏向量存储：

```python
from langchain_pinecone import PineconeSparseVectorStore

vector_store = PineconeSparseVectorStore(index=index, embedding=sparse_embeddings)
```

## 管理向量存储 {#manage-vector-store}

创建向量存储后，就可以添加和删除其中的条目。

### 向向量存储添加条目 {#add-items-to-vector-store}

使用 `add_documents` 函数可向向量存储添加条目。

```python
from uuid import uuid4

from langchain_core.documents import Document

documents = [
    Document(
        page_content="I had chocolate chip pancakes and scrambled eggs for breakfast this morning.",
        metadata={"source": "social"},
    ),
    Document(
        page_content="The weather forecast for tomorrow is cloudy and overcast, with a high of 62 degrees.",
        metadata={"source": "news"},
    ),
    Document(
        page_content="Building an exciting new project with LangChain - come check it out!",
        metadata={"source": "social"},
    ),
    Document(
        page_content="Robbers broke into the city bank and stole $1 million in cash.",
        metadata={"source": "news"},
    ),
    Document(
        page_content="Wow! That was an amazing movie. I can't wait to see it again.",
        metadata={"source": "social"},
    ),
    Document(
        page_content="Is the new iPhone worth the price? Read this review to find out.",
        metadata={"source": "website"},
    ),
    Document(
        page_content="The top 10 soccer players in the world right now.",
        metadata={"source": "website"},
    ),
    Document(
        page_content="LangGraph is the best framework for building stateful, agentic applications!",
        metadata={"source": "social"},
    ),
    Document(
        page_content="The stock market is down 500 points today due to fears of a recession.",
        metadata={"source": "news"},
    ),
    Document(
        page_content="I have a bad feeling I am going to get deleted :(",
        metadata={"source": "social"},
    ),
]

uuids = [str(uuid4()) for _ in range(len(documents))]

vector_store.add_documents(documents=documents, ids=uuids)
```

```python
['95b598af-c3dc-4a8a-bdb7-5d21283e5a86',
 '838614a5-5635-4efd-9ac3-5237a37a542b',
 '093fd11f-c85b-4c83-83f0-117df64ff442',
 'fb3ba32f-f802-410a-ad79-56f7bce938fe',
 '75cde9bf-7e91-4f06-8bae-c824dab16a08',
 '9de8f769-d604-4e56-b677-ee333cbc8e34',
 'f5f4ae97-88e6-4669-bcf7-87072bb08550',
 'f9f82811-187c-4b25-85b5-7a42b4da3bff',
 'ce45957c-e8fc-41ef-819b-1bd52b6fc815',
 '66cacc6f-b8e2-441b-9f7f-468788aad88f']
```

### 从向量存储删除条目 {#delete-items-from-vector-store}

可以通过 `delete` 方法从向量存储删除记录，传入包含要删除的文档 ID 的列表。

```python
vector_store.delete(ids=[uuids[-1]])
```

## 查询向量存储 {#query-vector-store}

将文档载入向量存储后，就可以开始查询。LangChain 提供多种查询方法。

先用 `similarity_search` 方法直接查询 `vector_store`，执行一次简单的向量搜索：

```python
results = vector_store.similarity_search("I'm building a new LangChain project!", k=3)

for res in results:
    print(f"* {res.page_content} [{res.metadata}]")
```

```text
* Building an exciting new project with LangChain - come check it out! [{'source': 'social'}]
* Building an exciting new project with LangChain - come check it out! [{'source': 'social'}]
* LangGraph is the best framework for building stateful, agentic applications! [{'source': 'social'}]
```

可以在查询中添加[元数据过滤条件](https://docs.pinecone.io/guides/data/understanding-metadata#metadata-query-language)，根据不同条件限制搜索范围。试着添加一个简单的条件，只匹配 `source=="social"` 的记录：

```python
results = vector_store.similarity_search(
    "I'm building a new LangChain project!",
    k=3,
    filter={"source": "social"},
)
for res in results:
    print(f"* {res.page_content} [{res.metadata}]")
```

```text
* Building an exciting new project with LangChain - come check it out! [{'source': 'social'}]
* Building an exciting new project with LangChain - come check it out! [{'source': 'social'}]
* LangGraph is the best framework for building stateful, agentic applications! [{'source': 'social'}]
```

对比可以看出，第一次查询返回的是来自 `"website"` 的另一条记录，添加过滤条件后的查询没有再返回它。

### 相似性搜索及分数 {#similarity-search-and-scores}

搜索时也可以一并返回相似度分数，结果是由 `(document, score)` 元组组成的列表。其中 `document` 是 LangChain 的 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 对象，包含文本内容和元数据。

```python
results = vector_store.similarity_search_with_score(
    "I'm building a new LangChain project!", k=3, filter={"source": "social"}
)
for doc, score in results:
    print(f"[SIM={score:3f}] {doc.page_content} [{doc.metadata}]")
```

```text
[SIM=12.959961] Building an exciting new project with LangChain - come check it out! [{'source': 'social'}]
[SIM=12.959961] Building an exciting new project with LangChain - come check it out! [{'source': 'social'}]
[SIM=1.942383] LangGraph is the best framework for building stateful, agentic applications! [{'source': 'social'}]
```

### 用作检索器 {#as-a-retriever}

在链和智能体中，通常会将向量存储作为 `VectorStoreRetriever` 使用。可以通过 `as_retriever` 方法创建：

```python
retriever = vector_store.as_retriever(
    search_type="similarity_score_threshold",
    search_kwargs={"k": 3, "score_threshold": 0.5},
)
retriever
```

```text
VectorStoreRetriever(tags=['PineconeSparseVectorStore', 'PineconeSparseEmbeddings'], vectorstore=<langchain_pinecone.vectorstores_sparse.PineconeSparseVectorStore object at 0x7c8087b24290>, search_type='similarity_score_threshold', search_kwargs={'k': 3, 'score_threshold': 0.5})
```

现在可以使用 `invoke` 方法调用检索器：

```python
retriever.invoke(
    input="I'm building a new LangChain project!", filter={"source": "social"}
)
```

```text
/usr/local/lib/python3.11/dist-packages/langchain_core/vectorstores/base.py:1082: UserWarning: Relevance scores must be between 0 and 1, got [(Document(id='093fd11f-c85b-4c83-83f0-117df64ff442', metadata={'source': 'social'}, page_content='Building an exciting new project with LangChain - come check it out!'), 6.97998045), (Document(id='54f8f645-9f77-4aab-b9fa-709fd91ae3b3', metadata={'source': 'social'}, page_content='Building an exciting new project with LangChain - come check it out!'), 6.97998045), (Document(id='f9f82811-187c-4b25-85b5-7a42b4da3bff', metadata={'source': 'social'}, page_content='LangGraph is the best framework for building stateful, agentic applications!'), 1.471191405)]
  self.vectorstore.similarity_search_with_relevance_scores(
```

```text
[Document(id='093fd11f-c85b-4c83-83f0-117df64ff442', metadata={'source': 'social'}, page_content='Building an exciting new project with LangChain - come check it out!'),
 Document(id='54f8f645-9f77-4aab-b9fa-709fd91ae3b3', metadata={'source': 'social'}, page_content='Building an exciting new project with LangChain - come check it out!'),
 Document(id='f9f82811-187c-4b25-85b5-7a42b4da3bff', metadata={'source': 'social'}, page_content='LangGraph is the best framework for building stateful, agentic applications!')]
```

## 用于检索增强生成 {#usage-for-retrieval-augmented-generation}

关于如何使用此向量存储实现检索增强生成（RAG），请参阅以下指南：

- [检索文档](/oss/deepagents/retrieval)
- [使用 LangChain 构建 RAG 应用](/oss/deepagents/rag)
- [智能体式 RAG](/oss/langgraph/agentic-rag)

---

## API 参考 {#api-reference}

有关所有功能和配置的详细说明，请参阅以下 API 参考：

- [PineconeSparseVectorStore](https://reference.langchain.com/python/langchain-pinecone/vectorstores_sparse/PineconeSparseVectorStore)
- [稀疏嵌入](https://reference.langchain.com/python/langchain-pinecone/embeddings/PineconeSparseEmbeddings)
