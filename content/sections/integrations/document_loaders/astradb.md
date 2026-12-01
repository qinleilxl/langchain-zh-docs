---
title: "AstraDB integration"
titleZh: "Astra DB 文档加载器集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/astradb"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Astra DB 文档加载器。"
integration:
  name: AstraDB
  pypi: langchain-astradb
---

# Astra DB 文档加载器集成



> [DataStax Astra DB](https://docs.datastax.com/en/astra-db-serverless/index.html) 是一款无服务器数据库，
> 基于 `Apache Cassandra®` 构建，支持 AI 应用，
> 并提供易用的 JSON API。

## 概览 {#overview}

Astra DB 文档加载器从 Astra DB 集合读取数据，并返回一个 LangChain [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 对象列表。

加载器接受以下参数：

* `api_endpoint`：Astra DB 的 API 端点，例如 `https://01234567-89ab-cdef-0123-456789abcdef-us-east1.apps.astra.datastax.com`。
* `token`：Astra DB 令牌，例如 `AstraCS:aBcD0123...`。
* `collection_name`：Astra DB 集合名称。
* `namespace`：（可选）Astra DB 命名空间，在 Astra DB 中称为 _keyspace_（键空间）。
* `filter_criteria`：（可选）查找查询使用的过滤条件。
* `projection`：（可选）查找查询使用的投影。
* `limit`：（可选）最多检索的文档数量。
* `extraction_function`：（可选）将 Astra DB 文档转换为 LangChain `page_content` 字符串的函数。默认为 `json.dumps`。

加载器为读取到的文档设置以下元数据：

```python
metadata={
    "namespace": "...",
    "api_endpoint": "...",
    "collection": "..."
}
```

## 配置 {#setup}

```python
!pip install "langchain-astradb>=0.6,<0.7"
```

## 使用文档加载器加载文档 {#load-documents-with-the-document-loader}

```python
from langchain_astradb import AstraDBLoader
```

[**API 参考：** `AstraDBLoader`](https://reference.langchain.com/python/langchain-astradb/document_loaders/AstraDBLoader)

```python
from getpass import getpass

ASTRA_DB_API_ENDPOINT = input("ASTRA_DB_API_ENDPOINT = ")
ASTRA_DB_APPLICATION_TOKEN = getpass("ASTRA_DB_APPLICATION_TOKEN = ")
```

```text
ASTRA_DB_API_ENDPOINT =  https://01234567-89ab-cdef-0123-456789abcdef-us-east1.apps.astra.datastax.com
ASTRA_DB_APPLICATION_TOKEN =  ········
```

```python
loader = AstraDBLoader(
    api_endpoint=ASTRA_DB_API_ENDPOINT,
    token=ASTRA_DB_APPLICATION_TOKEN,
    collection_name="movie_reviews",
    projection={"title": 1, "reviewtext": 1},
    limit=10,
)
```

```python
docs = loader.load()
```

```python
docs[0]
```

```text
Document(metadata={'namespace': 'default_keyspace', 'api_endpoint': 'https://01234567-89ab-cdef-0123-456789abcdef-us-east1.apps.astra.datastax.com', 'collection': 'movie_reviews'}, page_content='{"_id": "659bdffa16cbc4586b11a423", "title": "Dangerous Men", "reviewtext": "\\"Dangerous Men,\\" the picture\'s production notes inform, took 26 years to reach the big screen. After having seen it, I wonder: What was the rush?"}')
```
