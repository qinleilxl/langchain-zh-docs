---
title: "Astra DB integrations"
titleZh: "Astra DB 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/astradb"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Astra DB。"
---

# Astra DB 集成

> [DataStax Astra DB](https://docs.datastax.com/en/astra-db-serverless/index.html) 是基于 `Apache Cassandra®` 构建的无服务器数据库，适合 AI 应用，可通过易用的 JSON API 访问。

请参阅 [DataStax 提供的教程](https://docs.datastax.com/en/astra/astra-db-vector/tutorials/chatbot.html)。

## 安装与配置 {#installation-and-setup}

安装以下 Python 软件包：
```bash pip
pip install "langchain-astradb>=0.6,<0.7"
```

```bash uv
uv add langchain-astradb>=0.6,<0.7
```

如果还没有数据库，请先创建，然后获取[连接凭据](https://docs.datastax.com/en/astra-db-serverless/get-started/quickstart.html#create-a-database-and-store-your-credentials)。
设置以下变量：

```python
ASTRA_DB_API_ENDPOINT="API_ENDPOINT"
ASTRA_DB_APPLICATION_TOKEN="TOKEN"
```

## 向量存储 {#vector-store}

以下是几种常见的初始化方式：

```python
from langchain_astradb import AstraDBVectorStore

vector_store = AstraDBVectorStore(
    embedding=my_embedding,
    collection_name="my_store",
    api_endpoint=ASTRA_DB_API_ENDPOINT,
    token=ASTRA_DB_APPLICATION_TOKEN,
)


from astrapy.info import VectorServiceOptions

vector_store_vectorize = AstraDBVectorStore(
    collection_name="my_vectorize_store",
    api_endpoint=ASTRA_DB_API_ENDPOINT,
    token=ASTRA_DB_APPLICATION_TOKEN,
    collection_vector_service_options=VectorServiceOptions(
        provider="nvidia",
        model_name="NV-Embed-QA",
    ),
)


from astrapy.info import (
    CollectionLexicalOptions,
    CollectionRerankOptions,
    RerankServiceOptions,
    VectorServiceOptions,
)

vector_store_hybrid = AstraDBVectorStore(
    collection_name="my_hybrid_store",
    api_endpoint=ASTRA_DB_API_ENDPOINT,
    token=ASTRA_DB_APPLICATION_TOKEN,
    collection_vector_service_options=VectorServiceOptions(
        provider="nvidia",
        model_name="NV-Embed-QA",
    ),
    collection_lexical=CollectionLexicalOptions(analyzer="standard"),
    collection_rerank=CollectionRerankOptions(
        service=RerankServiceOptions(
            provider="nvidia",
            model_name="nvidia/llama-3.2-nv-rerankqa-1b-v2",
        ),
    ),
)
```

`AstraDBVectorStore` 类的主要功能包括：

- 原生异步 API；
- 在搜索时筛选元数据；
- 最大边际相关性（MMR）搜索；
- 在服务端计算嵌入（Astra DB 称为 [“vectorize”](https://docs.datastax.com/en/astra-db-serverless/databases/embedding-generation.html)）；
- 从已有数据的 Astra DB 集合自动检测配置；
- [混合搜索](https://docs.datastax.com/en/astra-db-serverless/databases/hybrid-search.html#the-hybrid-search-process)（向量搜索与 BM25 结合，再执行重排）；
- 支持非 Astra 的 Data API（如自托管 [HCD](https://docs.datastax.com/en/hyper-converged-database/1.1/get-started/get-started-hcd.html) 部署）。

详情见[示例笔记本](/oss/integrations/vectorstores/astradb)。

也可以参考 [DataStax 提供的示例](https://docs.datastax.com/en/astra/astra-db-vector/integrations/langchain.html)。

## 大语言模型缓存 {#llm-cache}

```python
from langchain_core.globals import set_llm_cache
from langchain_astradb import AstraDBCache

set_llm_cache(AstraDBCache(
    api_endpoint=ASTRA_DB_API_ENDPOINT,
    token=ASTRA_DB_APPLICATION_TOKEN,
))
```

## 大语言模型语义缓存 {#semantic-llm-cache}

```python
from langchain_core.globals import set_llm_cache
from langchain_astradb import AstraDBSemanticCache

set_llm_cache(AstraDBSemanticCache(
    embedding=my_embedding,
    api_endpoint=ASTRA_DB_API_ENDPOINT,
    token=ASTRA_DB_APPLICATION_TOKEN,
))
```

## 文档加载器 {#document-loader}

```python
from langchain_astradb import AstraDBLoader

loader = AstraDBLoader(
    collection_name="my_collection",
    api_endpoint=ASTRA_DB_API_ENDPOINT,
    token=ASTRA_DB_APPLICATION_TOKEN,
)
```

详情见[示例笔记本](/oss/integrations/document_loaders/astradb)。

## 自查询检索器 {#self-querying-retriever}

```python
from langchain_astradb import AstraDBVectorStore
from langchain_classic.retrievers.self_query.base import SelfQueryRetriever

vector_store = AstraDBVectorStore(
    embedding=my_embedding,
    collection_name="my_store",
    api_endpoint=ASTRA_DB_API_ENDPOINT,
    token=ASTRA_DB_APPLICATION_TOKEN,
)

retriever = SelfQueryRetriever.from_llm(
    my_llm,
    vector_store,
    document_content_description,
    metadata_field_info
)
```

## 存储 {#store}

```python
from langchain_astradb import AstraDBStore

store = AstraDBStore(
    collection_name="my_kv_store",
    api_endpoint=ASTRA_DB_API_ENDPOINT,
    token=ASTRA_DB_APPLICATION_TOKEN,
)
```

请参阅 [AstraDBStore](https://reference.langchain.com/python/langchain-astradb/storage/AstraDBStore) 的 API 参考。

## 字节存储 {#byte-store}

```python
from langchain_astradb import AstraDBByteStore

store = AstraDBByteStore(
    collection_name="my_kv_store",
    api_endpoint=ASTRA_DB_API_ENDPOINT,
    token=ASTRA_DB_APPLICATION_TOKEN,
)
```

请参阅 [AstraDBByteStore](https://reference.langchain.com/python/langchain-astradb/storage/AstraDBByteStore) 的 API 参考。
