---
title: "Redis integration"
titleZh: "Redis 向量存储集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/redis"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Redis 向量存储。"
integration:
  name: RedisVectorStore
  pypi: langchain-redis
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

# Redis 向量存储集成

> [Redis](https://redis.io/docs/latest/) 是面向实时 AI 应用的内存数据平台，支持向量搜索、全文搜索和语义缓存。

本笔记本介绍如何使用 `RedisVectorStore` 的相关功能。

## 配置 {#setup}

要使用 `RedisVectorStore`，请先安装合作伙伴提供的集成包，以及本笔记本用到的其他软件包。

```bash
pip install -qU langchain-redis langchain-openai
```

你需要一个正在运行并已启用 Redis Search 功能的 Redis 实例。建议使用 Redis 8.4 或更高版本。可以使用 Docker 在本地启动实例：

```bash
docker run -d --name redis -p 6379:6379 redis:8.4
```

或者使用 [Redis Cloud](https://redis.io/cloud/) 托管实例。

（可选）下载 [RedisInsight](https://redis.io/insight/)，它提供基于浏览器的图形界面，用于检查数据和索引。

```bash
docker run -d --name redisinsight -p 5540:5540 redis/redisinsight:latest
```

### 凭据 {#credentials}

设置以下环境变量来配置 Redis 连接：

```bash
export REDIS_URL="redis://localhost:6379"
```

如果 Redis 启用了身份验证：

```bash
export REDIS_URL="redis://username:password@localhost:6379"
```

如果使用 Redis Cloud，请使用数据库控制面板中的连接字符串：

```bash
export REDIS_URL="redis://default:<password>@<host>:<port>"
```

此包也支持 SSL/TLS（`rediss://`）以及高可用的 Redis Sentinel 部署（`redis+sentinel://`）。完整的连接选项请参阅 [langchain-redis README](https://github.com/langchain-ai/langchain-redis/blob/main/libs/redis/README.md#redis-connection-options)。

设置 OpenAI API 密钥：

```bash
export OPENAI_API_KEY="your-api-key-here"
```


> [!TIP]
>
> [`langchain-redis`](https://github.com/langchain-ai/langchain-redis/blob/main/libs/redis/README.md) 包还提供用于对话记忆的 `RedisChatMessageHistory` 和缓存 LLM 响应的 `RedisSemanticCache`。它们可以和向量存储共用同一个 Redis 实例。


## 初始化 {#initialization}

```python
import os
from langchain_openai import OpenAIEmbeddings

embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
```

```python
from langchain_redis import RedisConfig, RedisVectorStore

config = RedisConfig(
    index_name="my_vectors",
    redis_url=os.getenv("REDIS_URL", "redis://localhost:6379"),
    distance_metric="COSINE",  # Options: COSINE, L2, IP
    metadata_schema=[
        {"name": "baz", "type": "tag"},
        {"name": "foo", "type": "tag"},
    ]
)

vector_store = RedisVectorStore(embeddings=embeddings, config=config)
```


> [!NOTE]
>
> `metadata_schema` 参数告诉 Redis 应为哪些元数据字段建立索引。未列出的字段不能用于过滤。类别字符串值使用 `"tag"`，数值使用 `"numeric"`。


## 管理向量存储 {#manage-vector-store}

### 向向量存储添加条目 {#add-items-to-vector-store}

```python
texts = ["foo", "bar"]
metadatas = [{"baz": "bar"}, {"foo": "baz"}]
vector_store.add_texts(texts, metadatas=metadatas)
```

也可以使用自定义键添加文档：

```python
custom_keys = ["doc1", "doc2"]
vector_store.add_texts(texts, metadatas=metadatas, keys=custom_keys)
```

或者将 LangChain `Document` 对象传给 `add_documents`：

```python
from langchain_core.documents import Document

document_1 = Document(page_content="foo", metadata={"baz": "bar"})
document_2 = Document(page_content="bar", metadata={"foo": "baz"})
document_3 = Document(page_content="to be deleted")

documents = [document_1, document_2, document_3]
ids = ["1", "2", "3"]
vector_store.add_documents(documents=documents, ids=ids)
```

### 从向量存储删除条目 {#delete-items-from-vector-store}

```python
vector_store.delete(ids=["3"])
```

## 查询向量存储 {#query-vector-store}

创建向量存储并添加相关文档后，通常会在链或智能体运行时查询它。

### 直接查询 {#query-directly}

可以按以下方式执行简单的相似性搜索：

```python
query = "foo"
docs = vector_store.similarity_search(query, k=2)
for doc in docs:
    print(f"* {doc.page_content} [{doc.metadata}]")
```

#### 带分数的相似性搜索 {#similarity-search-with-score}

```python
docs_and_scores = vector_store.similarity_search_with_score(query, k=2)
for doc, score in docs_and_scores:
    print(f"* [SIM={score:.3f}] {doc.page_content} [{doc.metadata}]")
```

#### 带过滤条件的相似性搜索 {#similarity-search-with-filtering}

```python
from redisvl.query.filter import Tag

results = vector_store.similarity_search(
    query="foo",
    k=1,
    filter=Tag("baz") == "bar"
)
for doc in results:
    print(f"* {doc.page_content} [{doc.metadata}]")
```

#### 最大边际相关性（MMR）搜索 {#maximum-marginal-relevance-search}

```python
docs = vector_store.max_marginal_relevance_search(query, k=2, fetch_k=10)
for doc in docs:
    print(f"* {doc.page_content} [{doc.metadata}]")
```

#### 其他搜索方法 {#other-search-methods}

本笔记本未列出其他搜索方法，完整列表请参阅 [API 参考](https://reference.langchain.com/python/langchain-redis/vectorstores/RedisVectorStore)。


> [!TIP]
>
> Redis 支持将向量相似性与全文搜索结合的混合搜索。请参阅 [API 参考](https://reference.langchain.com/python/langchain-redis/vectorstores/RedisVectorStore)，了解 `similarity_search` 的参数，包括 `return_all` 和 `distance_threshold`。


### 转换为检索器后查询 {#query-by-turning-into-retriever}

你也可以将向量存储转换为检索器，以便在链中使用。

```python
retriever = vector_store.as_retriever(
    search_type="mmr",
    search_kwargs={"k": 1, "fetch_k": 2, "lambda_mult": 0.5},
)
retriever.invoke("your query here")
```

## 用于检索增强生成 {#usage-for-retrieval-augmented-generation}

关于如何使用此向量存储实现检索增强生成（RAG），请参阅以下指南：

- [检索文档](/oss/deepagents/retrieval)
- [使用 LangChain 构建 RAG 应用](/oss/deepagents/rag)
- [智能体式 RAG](/oss/langgraph/agentic-rag)

如需查看使用 `langchain-redis` 实现 RAG 的完整步骤，请参阅这个[示例笔记本](https://github.com/redis-developer/redis-ai-resources/blob/main/python-recipes/RAG/02_langchain.ipynb)。

---

## API 参考 {#api-reference}

有关 `RedisVectorStore` 的所有功能和配置的详细说明，请参阅 [API 参考](https://reference.langchain.com/python/langchain-redis/vectorstores/RedisVectorStore)。
