---
title: "Amazon MemoryDB integration"
titleZh: "Amazon MemoryDB 向量存储集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/memorydb"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Amazon MemoryDB 向量存储。"
integration:
  name: Amazon MemoryDB
  pypi: langchain-aws
---

# Amazon MemoryDB 向量存储集成

> [向量搜索](https://docs.aws.amazon.com/memorydb/latest/devguide/vector-search.html)介绍及 LangChain 集成指南。

## 什么是 Amazon MemoryDB？ {#what-is-amazon-memorydb}

MemoryDB 与流行的开源数据存储 Redis OSS 兼容，可继续使用熟悉而灵活的数据结构、API 和命令快速构建应用。MemoryDB 将所有数据保存在内存中，以实现微秒级读取、个位数毫秒级写入及高吞吐量。它还通过跨多个可用区（AZ）的事务日志持久保存数据，实现快速故障转移、数据库恢复和节点重启。

## MemoryDB 的向量搜索 {#vector-search-for-memorydb}

向量搜索扩展了 MemoryDB 的功能，可以与现有功能同时使用；不使用向量搜索的应用不受影响。MemoryDB 提供服务的所有区域均支持向量搜索。可以使用现有 MemoryDB 数据或 Redis OSS API 实现机器学习和生成式 AI 场景，例如检索增强生成、异常检测、文档检索和实时推荐。

* 为 Redis 哈希和 `JSON` 中的多个字段建立索引。
* 向量相似性搜索（使用 `HNSW` 执行 ANN，或使用 `FLAT` 执行 KNN）。
* 向量范围搜索，例如查找与查询向量距离在指定半径内的所有向量。
* 无性能损失的增量索引。

## 配置 {#setting-up}

### 安装 Redis Python 客户端 {#install-redis-python-client}

`Redis-py` 是用于连接 MemoryDB 的 Python 客户端。

```python
pip install -qU  redis langchain-aws
```

```python
from langchain_aws.embeddings import BedrockEmbeddings

embeddings = BedrockEmbeddings()
```

### 连接 MemoryDB {#memorydb-connection}

有效的 Redis URL 协议有：

1. `redis://`：连接 Redis 集群，不使用加密。
2. `rediss://`：连接 Redis 集群，使用 TLS 加密。

有关其他连接参数的更多信息，请参阅 [redis-py 文档](https://redis.readthedocs.io/en/stable/connections.html)。

### 示例数据 {#sample-data}

首先准备一些示例数据，以演示 Redis 向量存储的不同功能。

```python
metadata = [
    {
        "user": "john",
        "age": 18,
        "job": "engineer",
        "credit_score": "high",
    },
    {
        "user": "derrick",
        "age": 45,
        "job": "doctor",
        "credit_score": "low",
    },
    {
        "user": "nancy",
        "age": 94,
        "job": "doctor",
        "credit_score": "high",
    },
    {
        "user": "tyler",
        "age": 100,
        "job": "engineer",
        "credit_score": "high",
    },
    {
        "user": "joe",
        "age": 35,
        "job": "dentist",
        "credit_score": "medium",
    },
]
texts = ["foo", "foo", "foo", "bar", "bar"]
index_name = "users"
```

### 创建 MemoryDB 向量存储 {#create-memorydb-vector-store}

可以使用以下方法初始化 InMemoryVectorStore 实例：
* `InMemoryVectorStore.__init__`：直接初始化。
* `InMemoryVectorStore.from_documents`：从 `LangChain.docstore.Document` 对象列表初始化。
* `InMemoryVectorStore.from_texts`：从文本列表初始化，可选传入元数据。
* `InMemoryVectorStore.from_existing_index`：从现有 MemoryDB 索引初始化。

```python
from langchain_aws.vectorstores.inmemorydb import InMemoryVectorStore

vds = InMemoryVectorStore.from_texts(
    embeddings,
    redis_url="rediss://cluster_endpoint:6379/ssl=True ssl_cert_reqs=none",
)
```

```python
vds.index_name
```

```text
'users'
```

## 查询 {#querying}

可以根据使用场景选择不同的方式来查询 `InMemoryVectorStore`：

* `similarity_search`：查找与给定向量最相似的向量。
* `similarity_search_with_score`：查找与给定向量最相似的向量，并返回向量距离。
* `similarity_search_limit_score`：查找与给定向量最相似的向量，并用 `score_threshold` 限制返回的结果。
* `similarity_search_with_relevance_scores`：查找与给定向量最相似的向量，并返回向量相似度。
* `max_marginal_relevance_search`：查找与给定向量最相似的向量，同时提高结果多样性。

```python
results = vds.similarity_search("foo")
print(results[0].page_content)
```

```text
foo
```

```python
# with scores (distances)
results = vds.similarity_search_with_score("foo", k=5)
for result in results:
    print(f"Content: {result[0].page_content} --- Score: {result[1]}")
```

```text
Content: foo --- Score: 0.0
Content: foo --- Score: 0.0
Content: foo --- Score: 0.0
Content: bar --- Score: 0.1566
Content: bar --- Score: 0.1566
```

```python
# limit the vector distance that can be returned
results = vds.similarity_search_with_score("foo", k=5, distance_threshold=0.1)
for result in results:
    print(f"Content: {result[0].page_content} --- Score: {result[1]}")
```

```text
Content: foo --- Score: 0.0
Content: foo --- Score: 0.0
Content: foo --- Score: 0.0
```

```python
# with scores
results = vds.similarity_search_with_relevance_scores("foo", k=5)
for result in results:
    print(f"Content: {result[0].page_content} --- Similarity: {result[1]}")
```

```text
Content: foo --- Similarity: 1.0
Content: foo --- Similarity: 1.0
Content: foo --- Similarity: 1.0
Content: bar --- Similarity: 0.8434
Content: bar --- Similarity: 0.8434
```

```python
# you can also add new documents as follows
new_document = ["baz"]
new_metadata = [{"user": "sam", "age": 50, "job": "janitor", "credit_score": "high"}]
# both the document and metadata must be lists
vds.add_texts(new_document, new_metadata)
```

```python
['doc:users:b9c71d62a0a34241a37950b448dafd38']
```

## 将 MemoryDB 用作检索器 {#memorydb-as-retriever}

本节介绍将向量存储用作检索器的不同选项。

有三种检索方法可用，默认使用语义相似性。

```python
query = "foo"
results = vds.similarity_search_with_score(query, k=3, return_metadata=True)

for result in results:
    print("Content:", result[0].page_content, " --- Score: ", result[1])
```

```text
Content: foo  --- Score:  0.0
Content: foo  --- Score:  0.0
Content: foo  --- Score:  0.0
```

```python
retriever = vds.as_retriever(search_type="similarity", search_kwargs={"k": 4})
```

```python
docs = retriever.invoke(query)
docs
```

```python
[Document(page_content='foo', metadata={'id': 'doc:users_modified:988ecca7574048e396756efc0e79aeca', 'user': 'john', 'job': 'engineer', 'credit_score': 'high', 'age': '18'}),
 Document(page_content='foo', metadata={'id': 'doc:users_modified:009b1afeb4084cc6bdef858c7a99b48e', 'user': 'derrick', 'job': 'doctor', 'credit_score': 'low', 'age': '45'}),
 Document(page_content='foo', metadata={'id': 'doc:users_modified:7087cee9be5b4eca93c30fbdd09a2731', 'user': 'nancy', 'job': 'doctor', 'credit_score': 'high', 'age': '94'}),
 Document(page_content='bar', metadata={'id': 'doc:users_modified:01ef6caac12b42c28ad870aefe574253', 'user': 'tyler', 'job': 'engineer', 'credit_score': 'high', 'age': '100'})]
```

也可以使用 `similarity_distance_threshold` 检索器指定向量距离。

```python
retriever = vds.as_retriever(
    search_type="similarity_distance_threshold",
    search_kwargs={"k": 4, "distance_threshold": 0.1},
)
```

```python
docs = retriever.invoke(query)
docs
```

```python
[Document(page_content='foo', metadata={'id': 'doc:users_modified:988ecca7574048e396756efc0e79aeca', 'user': 'john', 'job': 'engineer', 'credit_score': 'high', 'age': '18'}),
 Document(page_content='foo', metadata={'id': 'doc:users_modified:009b1afeb4084cc6bdef858c7a99b48e', 'user': 'derrick', 'job': 'doctor', 'credit_score': 'low', 'age': '45'}),
 Document(page_content='foo', metadata={'id': 'doc:users_modified:7087cee9be5b4eca93c30fbdd09a2731', 'user': 'nancy', 'job': 'doctor', 'credit_score': 'high', 'age': '94'})]
```

最后，还可以用 `similarity_score_threshold` 指定相似文档的最低分数。

```python
retriever = vds.as_retriever(
    search_type="similarity_score_threshold",
    search_kwargs={"score_threshold": 0.9, "k": 10},
)
```

```python
retriever.invoke("foo")
```

```python
[Document(page_content='foo', metadata={'id': 'doc:users_modified:988ecca7574048e396756efc0e79aeca', 'user': 'john', 'job': 'engineer', 'credit_score': 'high', 'age': '18'}),
 Document(page_content='foo', metadata={'id': 'doc:users_modified:009b1afeb4084cc6bdef858c7a99b48e', 'user': 'derrick', 'job': 'doctor', 'credit_score': 'low', 'age': '45'}),
 Document(page_content='foo', metadata={'id': 'doc:users_modified:7087cee9be5b4eca93c30fbdd09a2731', 'user': 'nancy', 'job': 'doctor', 'credit_score': 'high', 'age': '94'})]
```

```python
retriever.invoke("foo")
```

```python
[Document(page_content='foo', metadata={'id': 'doc:users:8f6b673b390647809d510112cde01a27', 'user': 'john', 'job': 'engineer', 'credit_score': 'high', 'age': '18'}),
 Document(page_content='bar', metadata={'id': 'doc:users:93521560735d42328b48c9c6f6418d6a', 'user': 'tyler', 'job': 'engineer', 'credit_score': 'high', 'age': '100'}),
 Document(page_content='foo', metadata={'id': 'doc:users:125ecd39d07845eabf1a699d44134a5b', 'user': 'nancy', 'job': 'doctor', 'credit_score': 'high', 'age': '94'}),
 Document(page_content='foo', metadata={'id': 'doc:users:d6200ab3764c466082fde3eaab972a2a', 'user': 'derrick', 'job': 'doctor', 'credit_score': 'low', 'age': '45'})]
```

## 删除索引 {#delete-index}

要删除条目，必须指定其键。

```python
# delete the indices too
InMemoryVectorStore.drop_index(
    index_name="users", delete_documents=True, redis_url="redis://localhost:6379"
)
InMemoryVectorStore.drop_index(
    index_name="users_modified",
    delete_documents=True,
    redis_url="redis://localhost:6379",
)
```

```text
True
```
