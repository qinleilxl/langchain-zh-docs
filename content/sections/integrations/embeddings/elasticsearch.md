---
title: "Elasticsearch integration"
titleZh: "Elasticsearch 嵌入集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/elasticsearch"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Elasticsearch 上的嵌入模型。"
integration:
  name: Elasticsearch
  pypi: langchain-elasticsearch
---

# Elasticsearch 嵌入集成

本页演示如何使用托管在 Elasticsearch 中的模型生成嵌入。

可以根据部署方式选择相应的构造方法来实例化 `ElasticsearchEmbeddings`：

- 使用 Elastic Cloud 时，调用 `from_credentials`。
- 连接任意 Elasticsearch 集群时，调用 `from_es_connection`。

```python
!pip -q install langchain-elasticsearch
```

```python
from langchain_elasticsearch import ElasticsearchEmbeddings
```

```python
# Define the model ID
model_id = "your_model_id"
```

## 使用 `from_credentials` 测试 {#testing-with-from_credentials}

此方式需要 Elastic Cloud 的 `cloud_id`。

```python
# Instantiate ElasticsearchEmbeddings using credentials
embeddings = ElasticsearchEmbeddings.from_credentials(
    model_id,
    es_cloud_id="your_cloud_id",
    es_user="your_user",
    es_password="your_password",
)
```

```python
# Create embeddings for multiple documents
documents = [
    "This is an example document.",
    "Another example document to generate embeddings for.",
]
document_embeddings = embeddings.embed_documents(documents)
```

```python
# Print document embeddings
for i, embedding in enumerate(document_embeddings):
    print(f"Embedding for document {i + 1}: {embedding}")
```

```python
# Create an embedding for a single query
query = "This is a single query."
query_embedding = embeddings.embed_query(query)
```

```python
# Print query embedding
print(f"Embedding for query: {query_embedding}")
```

## 使用已有的 Elasticsearch 客户端连接测试 {#testing-with-existing-elasticsearch-client-connection}

这种方式适用于任意 Elasticsearch 部署。

```python
# Create Elasticsearch connection
from elasticsearch import Elasticsearch

es_connection = Elasticsearch(
    hosts=["https://es_cluster_url:port"], basic_auth=("user", "password")
)
```

```python
# Instantiate ElasticsearchEmbeddings using es_connection
embeddings = ElasticsearchEmbeddings.from_es_connection(
    model_id,
    es_connection,
)
```

```python
# Create embeddings for multiple documents
documents = [
    "This is an example document.",
    "Another example document to generate embeddings for.",
]
document_embeddings = embeddings.embed_documents(documents)
```

```python
# Print document embeddings
for i, embedding in enumerate(document_embeddings):
    print(f"Embedding for document {i + 1}: {embedding}")
```

```python
# Create an embedding for a single query
query = "This is a single query."
query_embedding = embeddings.embed_query(query)
```

```python
# Print query embedding
print(f"Embedding for query: {query_embedding}")
```
