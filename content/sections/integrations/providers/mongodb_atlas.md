---
title: "MongoDB atlas integrations"
titleZh: "MongoDB Atlas 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/mongodb_atlas"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 MongoDB Atlas。"
---

# MongoDB Atlas 集成

> [MongoDB Atlas](https://www.mongodb.com/docs/atlas/) 是全托管云数据库，
> 可在 AWS、Azure 和 GCP 上使用。它支持在 MongoDB 的
> 文档数据上进行原生向量搜索。

## 安装与配置 {#installation-and-setup}

请参阅[详细配置说明](/oss/integrations/vectorstores/mongodb_atlas)。

需要安装 Python 软件包 `langchain-mongodb`。

```bash pip
pip install langchain-mongodb
```

```bash uv
uv add langchain-mongodb
```

## 向量存储 {#vector-store}

请参阅[使用示例](/oss/integrations/vectorstores/mongodb_atlas)。

```python
from langchain_mongodb import MongoDBAtlasVectorSearch
```

## 检索器 {#retrievers}

请参阅[使用示例](/oss/integrations/retrievers/mongodb_atlas)。

### 全文搜索检索器 {#full-text-search-retriever}

> `Hybrid Search Retriever` 使用 Lucene 的标准分析器
> （`BM25`）执行全文搜索。

```python
from langchain_mongodb.retrievers import MongoDBAtlasFullTextSearchRetriever
```

### 混合搜索检索器 {#hybrid-search-retriever}

> `Hybrid Search Retriever` 结合向量搜索与全文搜索，
> 并使用倒数排名融合（`Reciprocal Rank Fusion`，`RRF`）算法对两者进行加权。

```python
from langchain_mongodb.retrievers import MongoDBAtlasHybridSearchRetriever
```

## 模型缓存 {#model-caches}

### MongoDBCache {#mongodbcache}

用于在 MongoDB 中保存简单缓存的抽象。它不使用语义缓存，生成前也无需在集合上创建索引。

导入此缓存：
```python
from langchain_mongodb.cache import MongoDBCache
```

按以下方式让大语言模型使用此缓存：
```python
from langchain_core.globals import set_llm_cache

# use any embedding provider...
from tests.integration_tests.vectorstores.fake_embeddings import FakeEmbeddings

mongodb_atlas_uri = "<YOUR_CONNECTION_STRING>"
COLLECTION_NAME="<YOUR_CACHE_COLLECTION_NAME>"
DATABASE_NAME="<YOUR_DATABASE_NAME>"

set_llm_cache(MongoDBCache(
    connection_string=mongodb_atlas_uri,
    collection_name=COLLECTION_NAME,
    database_name=DATABASE_NAME,
))
```


### MongoDBAtlasSemanticCache {#mongodbatlassemanticcache}
语义缓存根据用户输入与已有缓存结果之间的语义相似度，检索缓存的提示。其底层将 MongoDB Atlas 同时用作缓存和向量存储。
MongoDBAtlasSemanticCache 继承自 `MongoDBAtlasVectorSearch`，需要配置 Atlas Vector Search 索引才能运行。索引配置方法见[使用示例](/oss/integrations/vectorstores/mongodb_atlas)。

导入此缓存：
```python
from langchain_mongodb.cache import MongoDBAtlasSemanticCache
```

按以下方式让大语言模型使用此缓存：
```python
from langchain_core.globals import set_llm_cache

# use any embedding provider...
from tests.integration_tests.vectorstores.fake_embeddings import FakeEmbeddings

mongodb_atlas_uri = "<YOUR_CONNECTION_STRING>"
COLLECTION_NAME="<YOUR_CACHE_COLLECTION_NAME>"
DATABASE_NAME="<YOUR_DATABASE_NAME>"

set_llm_cache(MongoDBAtlasSemanticCache(
    embedding=FakeEmbeddings(),
    connection_string=mongodb_atlas_uri,
    collection_name=COLLECTION_NAME,
    database_name=DATABASE_NAME,
))
```
