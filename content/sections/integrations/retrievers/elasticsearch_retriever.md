---
title: "Elasticsearch integration"
titleZh: "ElasticsearchRetriever 集成"
source: "https://docs.langchain.com/oss/python/integrations/retrievers/elasticsearch_retriever"
status: "translated"
descriptionZh: "使用 LangChain Python 集成 Elasticsearch 检索器。"
integration:
  name: ElasticsearchRetriever
  pypi: langchain-elasticsearch
  self_host: true
  cloud_offering: true
  package_md: '[`langchain-elasticsearch`](https://reference.langchain.com/python/langchain-elasticsearch/retrievers/ElasticsearchRetriever)'
---

# ElasticsearchRetriever 集成

> [Elasticsearch](https://www.elastic.co/elasticsearch/) 是一个分布式、遵循 REST 风格的搜索和分析引擎。它提供支持多租户的分布式全文搜索引擎，具有 HTTP Web 接口，采用无需预定义模式的 JSON 文档。它支持关键词搜索、向量搜索、混合搜索和复杂筛选。

`ElasticsearchRetriever` 是一个通用封装，可通过 [Query DSL](https://www.elastic.co/guide/en/elasticsearch/reference/current/query-dsl.html) 灵活访问 `Elasticsearch` 的全部功能。常见场景通常使用其他类（如 `ElasticsearchStore`、`ElasticsearchEmbeddings`）即可。如果这些类不能满足需求，可以使用 `ElasticsearchRetriever`。

本指南介绍如何开始使用 Elasticsearch [检索器](/oss/deepagents/retrieval)。有关 `ElasticsearchRetriever` 所有功能和配置的详细说明，请参阅 [API 参考](https://reference.langchain.com/python/langchain-elasticsearch/retrievers/ElasticsearchRetriever)。

## 准备工作 {#setup}

Elasticsearch 实例主要有两种部署方式：

- **Elastic Cloud：**[Elastic Cloud](https://cloud.elastic.co/) 是托管式 Elasticsearch 服务。你可以注册[免费试用](https://www.elastic.co/cloud/cloud-trial-overview)。
  对于无需登录凭据的 Elasticsearch 实例，将 Elasticsearch URL、索引名称和嵌入对象传给构造函数即可。原文此处也提到了启用安全设置的 Docker 实例，连接前请核对实际认证配置。

- **本地安装 Elasticsearch：**在本地运行 Elasticsearch，最简单的办法是使用官方 Elasticsearch Docker 镜像。详情见 [Elasticsearch Docker 文档](https://www.elastic.co/guide/en/elasticsearch/reference/current/docker.html)。

如果希望自动追踪各次查询，可以取消下方的注释并设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

此检索器由 `langchain-elasticsearch` 包提供。为了演示如何生成文本[嵌入](/oss/integrations/embeddings)，还需要安装 `langchain-community`。

> [!WARNING]
>
> `langchain-community` 包已停止维护。从 `langchain_community` 导入的示例可能已经过时或无法运行，请谨慎使用。


```python
pip install -qU langchain-community langchain-elasticsearch
```

```python
from typing import Any, Dict, Iterable

from elasticsearch import Elasticsearch
from elasticsearch.helpers import bulk
from langchain_community.embeddings import DeterministicFakeEmbedding
from langchain_core.documents import Document
from langchain.embeddings import Embeddings
from langchain_elasticsearch import ElasticsearchRetriever
```

### 配置 {#configure}

在这里配置 Elasticsearch 连接。本例使用本地运行的实例。也可以注册 [Elastic Cloud](https://cloud.elastic.co/) 账号并开始[免费试用](https://www.elastic.co/cloud/cloud-trial-overview)。

```python
es_url = "http://localhost:9200"
es_client = Elasticsearch(hosts=[es_url])
es_client.info()
```

为了演示向量搜索，这里使用随机嵌入。在实际场景中，请选择 LangChain 提供的某个[嵌入类](/oss/integrations/embeddings)。

```python
embeddings = DeterministicFakeEmbedding(size=3)
```

#### 定义示例数据 {#define-example-data}

```python
index_name = "test-langchain-retriever"
text_field = "text"
dense_vector_field = "fake_embedding"
num_characters_field = "num_characters"
texts = [
    "foo",
    "bar",
    "world",
    "hello world",
    "hello",
    "foo bar",
    "bla bla foo",
]
```

#### 为数据建立索引 {#index-data}

`ElasticsearchRetriever` 通常适用于 Elasticsearch 索引已有数据的情况。这里为几篇示例文本文档建立索引。如果你通过 `ElasticsearchStore.from_documents` 等方式创建了索引，也可以直接使用。

```python
def create_index(
    es_client: Elasticsearch,
    index_name: str,
    text_field: str,
    dense_vector_field: str,
    num_characters_field: str,
):
    es_client.indices.create(
        index=index_name,
        mappings={
            "properties": {
                text_field: {"type": "text"},
                dense_vector_field: {"type": "dense_vector"},
                num_characters_field: {"type": "integer"},
            }
        },
    )


def index_data(
    es_client: Elasticsearch,
    index_name: str,
    text_field: str,
    dense_vector_field: str,
    embeddings: Embeddings,
    texts: Iterable[str],
    refresh: bool = True,
) -> None:
    create_index(
        es_client, index_name, text_field, dense_vector_field, num_characters_field
    )

    vectors = embeddings.embed_documents(list(texts))
    requests = [
        {
            "_op_type": "index",
            "_index": index_name,
            "_id": i,
            text_field: text,
            dense_vector_field: vector,
            num_characters_field: len(text),
        }
        for i, (text, vector) in enumerate(zip(texts, vectors))
    ]

    bulk(es_client, requests)

    if refresh:
        es_client.indices.refresh(index=index_name)

    return len(requests)
```

```python
index_data(es_client, index_name, text_field, dense_vector_field, embeddings, texts)
```

```text
7
```

## 实例化 {#instantiation}

### 向量搜索 {#vector-search}

本例使用模拟嵌入演示稠密向量检索。

```python
def vector_query(search_query: str) -> Dict:
    vector = embeddings.embed_query(search_query)  # same embeddings as for indexing
    return {
        "knn": {
            "field": dense_vector_field,
            "query_vector": vector,
            "k": 5,
            "num_candidates": 10,
        }
    }


vector_retriever = ElasticsearchRetriever.from_es_params(
    index_name=index_name,
    body_func=vector_query,
    content_field=text_field,
    url=es_url,
)

vector_retriever.invoke("foo")
```

```python
[Document(page_content='foo', metadata={'_index': 'test-langchain-index', '_id': '0', '_score': 1.0, '_source': {'fake_embedding': [-2.336764233933763, 0.27510289545940503, -0.7957597268194339], 'num_characters': 3}}),
 Document(page_content='world', metadata={'_index': 'test-langchain-index', '_id': '2', '_score': 0.6770179, '_source': {'fake_embedding': [-0.7041151202179595, -1.4652961969276497, -0.25786766898672847], 'num_characters': 5}}),
 Document(page_content='hello world', metadata={'_index': 'test-langchain-index', '_id': '3', '_score': 0.4816144, '_source': {'fake_embedding': [0.42728413221815387, -1.1889908285425348, -1.445433230084671], 'num_characters': 11}}),
 Document(page_content='hello', metadata={'_index': 'test-langchain-index', '_id': '4', '_score': 0.46853775, '_source': {'fake_embedding': [-0.28560441330564046, 0.9958894823084921, 1.5489829880195058], 'num_characters': 5}}),
 Document(page_content='foo bar', metadata={'_index': 'test-langchain-index', '_id': '5', '_score': 0.2086992, '_source': {'fake_embedding': [0.2533670476638539, 0.08100381646160418, 0.7763644080870179], 'num_characters': 7}})]
```

### BM25 {#bm25}

传统的关键词匹配。

```python
def bm25_query(search_query: str) -> Dict:
    return {
        "query": {
            "match": {
                text_field: search_query,
            },
        },
    }


bm25_retriever = ElasticsearchRetriever.from_es_params(
    index_name=index_name,
    body_func=bm25_query,
    content_field=text_field,
    url=es_url,
)

bm25_retriever.invoke("foo")
```

```python
[Document(page_content='foo', metadata={'_index': 'test-langchain-index', '_id': '0', '_score': 0.9711467, '_source': {'fake_embedding': [-2.336764233933763, 0.27510289545940503, -0.7957597268194339], 'num_characters': 3}}),
 Document(page_content='foo bar', metadata={'_index': 'test-langchain-index', '_id': '5', '_score': 0.7437035, '_source': {'fake_embedding': [0.2533670476638539, 0.08100381646160418, 0.7763644080870179], 'num_characters': 7}}),
 Document(page_content='bla bla foo', metadata={'_index': 'test-langchain-index', '_id': '6', '_score': 0.6025789, '_source': {'fake_embedding': [1.7365927060137358, -0.5230400847844948, 0.7978339724186192], 'num_characters': 11}})]
```

### 混合搜索 {#hybrid-search}

结合向量搜索和 BM25 搜索，并用[倒数排名融合](https://www.elastic.co/guide/en/elasticsearch/reference/current/rrf.html)（RRF）合并结果集。

```python
def hybrid_query(search_query: str) -> Dict:
    vector = embeddings.embed_query(search_query)  # same embeddings as for indexing
    return {
        "retriever": {
            "rrf": {
                "retrievers": [
                    {
                        "standard": {
                            "query": {
                                "match": {
                                    text_field: search_query,
                                }
                            }
                        }
                    },
                    {
                        "knn": {
                            "field": dense_vector_field,
                            "query_vector": vector,
                            "k": 5,
                            "num_candidates": 10,
                        }
                    },
                ]
            }
        }
    }


hybrid_retriever = ElasticsearchRetriever.from_es_params(
    index_name=index_name,
    body_func=hybrid_query,
    content_field=text_field,
    url=es_url,
)

hybrid_retriever.invoke("foo")
```

```python
[Document(page_content='foo', metadata={'_index': 'test-langchain-index', '_id': '0', '_score': 0.9711467, '_source': {'fake_embedding': [-2.336764233933763, 0.27510289545940503, -0.7957597268194339], 'num_characters': 3}}),
 Document(page_content='foo bar', metadata={'_index': 'test-langchain-index', '_id': '5', '_score': 0.7437035, '_source': {'fake_embedding': [0.2533670476638539, 0.08100381646160418, 0.7763644080870179], 'num_characters': 7}}),
 Document(page_content='bla bla foo', metadata={'_index': 'test-langchain-index', '_id': '6', '_score': 0.6025789, '_source': {'fake_embedding': [1.7365927060137358, -0.5230400847844948, 0.7978339724186192], 'num_characters': 11}})]
```

### 模糊匹配 {#fuzzy-matching}

允许拼写错误的关键词匹配。

```python
def fuzzy_query(search_query: str) -> Dict:
    return {
        "query": {
            "match": {
                text_field: {
                    "query": search_query,
                    "fuzziness": "AUTO",
                }
            },
        },
    }


fuzzy_retriever = ElasticsearchRetriever.from_es_params(
    index_name=index_name,
    body_func=fuzzy_query,
    content_field=text_field,
    url=es_url,
)

fuzzy_retriever.invoke("fox")  # note the character tolerance
```

```python
[Document(page_content='foo', metadata={'_index': 'test-langchain-index', '_id': '0', '_score': 0.6474311, '_source': {'fake_embedding': [-2.336764233933763, 0.27510289545940503, -0.7957597268194339], 'num_characters': 3}}),
 Document(page_content='foo bar', metadata={'_index': 'test-langchain-index', '_id': '5', '_score': 0.49580228, '_source': {'fake_embedding': [0.2533670476638539, 0.08100381646160418, 0.7763644080870179], 'num_characters': 7}}),
 Document(page_content='bla bla foo', metadata={'_index': 'test-langchain-index', '_id': '6', '_score': 0.40171927, '_source': {'fake_embedding': [1.7365927060137358, -0.5230400847844948, 0.7978339724186192], 'num_characters': 11}})]
```

### 复杂筛选 {#complex-filtering}

组合针对不同字段的筛选条件。

```python
def filter_query_func(search_query: str) -> Dict:
    return {
        "query": {
            "bool": {
                "must": [
                    {"range": {num_characters_field: {"gte": 5}}},
                ],
                "must_not": [
                    {"prefix": {text_field: "bla"}},
                ],
                "should": [
                    {"match": {text_field: search_query}},
                ],
            }
        }
    }


filtering_retriever = ElasticsearchRetriever.from_es_params(
    index_name=index_name,
    body_func=filter_query_func,
    content_field=text_field,
    url=es_url,
)

filtering_retriever.invoke("foo")
```

```python
[Document(page_content='foo bar', metadata={'_index': 'test-langchain-index', '_id': '5', '_score': 1.7437035, '_source': {'fake_embedding': [0.2533670476638539, 0.08100381646160418, 0.7763644080870179], 'num_characters': 7}}),
 Document(page_content='world', metadata={'_index': 'test-langchain-index', '_id': '2', '_score': 1.0, '_source': {'fake_embedding': [-0.7041151202179595, -1.4652961969276497, -0.25786766898672847], 'num_characters': 5}}),
 Document(page_content='hello world', metadata={'_index': 'test-langchain-index', '_id': '3', '_score': 1.0, '_source': {'fake_embedding': [0.42728413221815387, -1.1889908285425348, -1.445433230084671], 'num_characters': 11}}),
 Document(page_content='hello', metadata={'_index': 'test-langchain-index', '_id': '4', '_score': 1.0, '_source': {'fake_embedding': [-0.28560441330564046, 0.9958894823084921, 1.5489829880195058], 'num_characters': 5}})]
```

请注意，与查询匹配的文档排在第一位。通过筛选条件的其他文档也会出现在结果中，但它们的得分相同。

### 自定义文档映射 {#custom-document-mapper}

你可以自定义将 Elasticsearch 命中结果映射为 LangChain 文档的函数。

```python
def num_characters_mapper(hit: Dict[str, Any]) -> Document:
    num_chars = hit["_source"][num_characters_field]
    content = hit["_source"][text_field]
    return Document(
        page_content=f"This document has {num_chars} characters",
        metadata={"text_content": content},
    )


custom_mapped_retriever = ElasticsearchRetriever.from_es_params(
    index_name=index_name,
    body_func=filter_query_func,
    document_mapper=num_characters_mapper,
    url=es_url,
)

custom_mapped_retriever.invoke("foo")
```

```python
[Document(page_content='This document has 7 characters', metadata={'text_content': 'foo bar'}),
 Document(page_content='This document has 5 characters', metadata={'text_content': 'world'}),
 Document(page_content='This document has 11 characters', metadata={'text_content': 'hello world'}),
 Document(page_content='This document has 5 characters', metadata={'text_content': 'hello'})]
```

## 使用方法 {#usage}

在上面的示例中，我们用 `invoke` 发出单次查询。

---

## API 参考 {#api-reference}

有关 `ElasticsearchRetriever` 所有功能和配置的详细说明，请参阅 [API 参考](https://reference.langchain.com/python/langchain-elasticsearch/retrievers/ElasticsearchRetriever)。
