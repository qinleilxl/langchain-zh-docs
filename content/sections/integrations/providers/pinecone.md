---
title: "Pinecone integrations"
titleZh: "Pinecone 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/pinecone"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Pinecone。"
---

# Pinecone 集成

> [Pinecone](https://docs.pinecone.io/docs/overview) 是一个功能丰富的向量数据库。


## 安装与配置 {#installation-and-setup}

安装 Python SDK：

```bash pip
pip install langchain-pinecone
```

```bash uv
uv add langchain-pinecone
```


## 向量存储 {#vector-store}

可通过 Pinecone 索引的封装将索引用作向量存储，
用于语义搜索或示例选择。

```python
from langchain_pinecone import PineconeVectorStore
```

有关 Pinecone 向量存储的详细用法，请参阅[此笔记本](/oss/integrations/vectorstores/pinecone)。

### 稀疏向量存储 {#sparse-vector-store}

LangChain 的 `PineconeSparseVectorStore` 使用 Pinecone 的英文稀疏模型实现稀疏检索。它将文本映射到稀疏向量，支持添加文档和进行相似度搜索。

```python
from langchain_pinecone import PineconeSparseVectorStore

# Initialize sparse vector store
vector_store = PineconeSparseVectorStore(
    index=my_index,
    embedding_model="pinecone-sparse-english-v0"
)
# Add documents
vector_store.add_documents(documents)
# Query
results = vector_store.similarity_search("your query", k=3)
```

详细步骤请参阅 [Pinecone 稀疏向量存储笔记本](/oss/integrations/vectorstores/pinecone_sparse)。

### 稀疏嵌入 {#sparse-embedding}

LangChain 的 `PineconeSparseEmbeddings` 使用 Pinecone 的 `pinecone-sparse-english-v0` 模型生成稀疏嵌入。

```python
from langchain_pinecone.embeddings import PineconeSparseEmbeddings

# Initialize sparse embeddings
sparse_embeddings = PineconeSparseEmbeddings(
    model="pinecone-sparse-english-v0"
)
# Embed a single query (returns SparseValues)
query_embedding = sparse_embeddings.embed_query("sample text")

# Embed multiple documents (returns list of SparseValues)
docs = ["Document 1 content", "Document 2 content"]
doc_embeddings = sparse_embeddings.embed_documents(docs)
```

详细用法请参阅 [Pinecone 稀疏嵌入笔记本](/oss/integrations/vectorstores/pinecone_sparse)。


## 检索器 {#retrievers}

### 自查询检索器 {#self-query-retriever}

Pinecone 向量存储可用作自查询检索器。
