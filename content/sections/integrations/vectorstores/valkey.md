---
title: "Valkey"
titleZh: "Valkey 向量存储集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/valkey"
status: "translated"
integration:
  name: ValkeyVectorStore
  pypi: langchain-aws
  featured: true
  delete_by_id: true
  filtering: true
  search_by_vector: true
  search_with_score: true
  async_api: false
  passes_standard_tests: false
  multi_tenancy: false
  ids_in_add_documents: true
---

# Valkey 向量存储集成

> [Valkey](https://valkey.io/) 是开源的高性能键值数据存储，支持缓存、消息队列等工作负载，也可以作为主要数据库。Valkey 可以作为独立守护进程运行，也可以在集群中运行，并提供复制和高可用性选项。

本文介绍如何搭配 [Amazon ElastiCache for Valkey](https://aws.amazon.com/elasticache/) 或 [Amazon MemoryDB for Valkey](https://aws.amazon.com/memorydb/) 使用 Valkey 向量存储。

## 配置 {#setup}

安装所需的依赖：

```bash pip
pip install "langchain-aws[valkey]"
```

```bash uv
uv add langchain-aws --extra valkey
```


> [!NOTE]
>
> Valkey 集成要求 `langchain-aws>=1.5.0`。如果正在使用较早的版本，请直接安装此依赖：
> ```bash
> pip install langchain-aws valkey-glide-sync
> ```


## 基本用法 {#basic-usage}

### 使用 Bedrock 嵌入 {#with-bedrock-embeddings}

```python
from langchain_aws import BedrockEmbeddings
from langchain_aws.vectorstores import ValkeyVectorStore

# Initialize embeddings
embeddings = BedrockEmbeddings(
    model_id="amazon.titan-embed-text-v1",
    region_name="us-east-1"
)

# Create vector store from texts
vectorstore = ValkeyVectorStore.from_texts(
    texts=["Valkey is fast", "Valkey supports vector search"],
    embedding=embeddings,
    valkey_url="valkey://localhost:6379",
    index_name="my_index"
)

# Perform similarity search
results = vectorstore.similarity_search("fast database", k=2)
for doc in results:
    print(doc.page_content)
```

### 使用 Ollama 嵌入 {#with-ollama-embeddings}

```python
from langchain_ollama import OllamaEmbeddings
from langchain_aws.vectorstores import ValkeyVectorStore

# Initialize Ollama embeddings
embeddings = OllamaEmbeddings(
    model="nomic-embed-text",
    base_url="http://localhost:11434"
)

# Create vector store
vectorstore = ValkeyVectorStore(
    embedding=embeddings,
    valkey_url="valkey://localhost:6379",
    index_name="my_index",
    vector_schema={
        "name": "content_vector",
        "algorithm": "FLAT",
        "dims": 768,  # nomic-embed-text dimension
        "distance_metric": "COSINE",
        "datatype": "FLOAT32",
    }
)

# Add texts
vectorstore.add_texts(
    texts=["Document 1", "Document 2"],
    metadatas=[{"source": "doc1"}, {"source": "doc2"}]
)

# Search
results = vectorstore.similarity_search("query", k=2)
```

## 连接 URL {#connection-urls}

ValkeyVectorStore 支持多种连接 URL 格式：

```python
# Standalone
valkey_url = "valkey://localhost:6379"

# With authentication
valkey_url = "valkey://username:password@host:6379"

# SSL/TLS
valkey_url = "valkeyss://host:6379"

# SSL with authentication
valkey_url = "valkeyss://username:password@host:6379"
```

## 使用 AWS ElastiCache for Valkey {#aws-elasticache-for-valkey}

```python
from langchain_aws import BedrockEmbeddings
from langchain_aws.vectorstores import ValkeyVectorStore

embeddings = BedrockEmbeddings()

# Connect to ElastiCache cluster
vectorstore = ValkeyVectorStore(
    embedding=embeddings,
    valkey_url="valkeyss://my-cluster.cache.amazonaws.com:6379",
    index_name="my_index"
)

# Add documents
vectorstore.add_texts(
    texts=["Document 1", "Document 2"],
    metadatas=[{"source": "doc1"}, {"source": "doc2"}]
)
```

## 按元数据过滤 {#metadata-filtering}

```python
from langchain_aws.vectorstores.valkey.filters import ValkeyTag, ValkeyNum

# Add documents with metadata
vectorstore.add_texts(
    texts=["AI article from 2024", "ML paper from 2023"],
    metadatas=[
        {"category": "ai", "year": 2024},
        {"category": "ml", "year": 2023}
    ]
)

# Search with filters
filter_expr = (ValkeyTag("category") == "ai") & (ValkeyNum("year") >= 2024)
results = vectorstore.similarity_search(
    "artificial intelligence",
    k=5,
    filter=str(filter_expr)
)
```

## 自定义向量架构 {#custom-vector-schema}

```python
from langchain_aws.vectorstores import ValkeyVectorStore

vectorstore = ValkeyVectorStore(
    embedding=embeddings,
    valkey_url="valkey://localhost:6379",
    index_name="my_index",
    vector_schema={
        "name": "content_vector",
        "algorithm": "HNSW",  # or "FLAT"
        "dims": 1536,
        "distance_metric": "COSINE",  # or "L2", "IP"
        "datatype": "FLOAT32",
    }
)
```

## API 参考 {#api-reference}

详细的 API 文档请参阅 [`ValkeyVectorStore`](https://reference.langchain.com/python/langchain-aws/vectorstores/valkey/base/ValkeyVectorStore)。
