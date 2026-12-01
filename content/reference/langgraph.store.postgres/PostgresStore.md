---
source: https://reference.langchain.com/python/langgraph.store.postgres/PostgresStore
title: PostgresStore
kind: class
descriptionZh: 使用 PostgreSQL 存储数据，并可通过 pgvector 进行向量搜索。
qualifiedName: langgraph.store.postgres.base.PostgresStore
version: 3.2.1
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint-postgres/langgraph/store/postgres/base.py#L668
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint-postgres/LICENSE
---

以 PostgreSQL 为后端的存储，可选择通过 pgvector 进行向量搜索。

**示例**
基本设置和用法：
```python
from langgraph.store.postgres import PostgresStore
from psycopg import Connection

conn_string = "postgresql://user:pass@localhost:5432/dbname"

# Using direct connection
with Connection.connect(conn_string) as conn:
    store = PostgresStore(conn)
    store.setup() # Run migrations. Done once

    # Store and retrieve data
    store.put(("users", "123"), "prefs", {"theme": "dark"})
    item = store.get(("users", "123"), "prefs")
```

也可以使用便捷的 `from_conn_string` 方法：

```python
from langgraph.store.postgres import PostgresStore

conn_string = "postgresql://user:pass@localhost:5432/dbname"

with PostgresStore.from_conn_string(conn_string) as store:
    store.setup()

    # Store and retrieve data
    store.put(("users", "123"), "prefs", {"theme": "dark"})
    item = store.get(("users", "123"), "prefs")
```

使用 LangChain 嵌入向量进行搜索：
```python
from langchain.embeddings import init_embeddings
from langgraph.store.postgres import PostgresStore

conn_string = "postgresql://user:pass@localhost:5432/dbname"

with PostgresStore.from_conn_string(
    conn_string,
    index={
        "dims": 1536,
        "embed": init_embeddings("openai:text-embedding-3-small"),
        "fields": ["text"]  # specify which fields to embed. Default is the whole serialized value
    }
) as store:
    store.setup() # Do this once to run migrations

    # Store documents
    store.put(("docs",), "doc1", {"text": "Python tutorial"})
    store.put(("docs",), "doc2", {"text": "TypeScript guide"})
    store.put(("docs",), "doc2", {"text": "Other guide"}, index=False) # don't index

    # Search by similarity
    results = store.search(("docs",), query="programming guides", limit=2)
```

## 签名 {#signature}

```python
PostgresStore(
    self,
    conn: _pg_internal.Conn,
    *,
    pipe: Pipeline | None = None,
    deserializer: Callable[[bytes | orjson.Fragment], dict[str, Any]] | None = None,
    index: PostgresIndexConfig | None = None,
    ttl: TTLConfig | None = None,
)
```

## 说明 {#description}

**注意：**

语义搜索默认关闭。创建存储时可以传入 `index` 配置来启用。未配置时，传给 `put` 或 `aput` 的 `index` 参数不会生效。

**警告：**

首次使用前请调用 `setup()` 创建必要的表和索引。要使用向量搜索，数据库必须提供 pgvector 扩展。

**注意：**

如果提供了 TTL 配置，必须显式调用 `start_ttl_sweeper()` 启动清理过期条目的后台线程。用完存储后应调用 `stop_ttl_sweeper()`，以正确清理资源。

## 继承 {#extends}

- `BaseStore`
- `BasePostgresStore[_pg_internal.Conn]`

## 构造函数 {#constructors}

```python
__init__(
    self,
    conn: _pg_internal.Conn,
    *,
    pipe: Pipeline | None = None,
    deserializer: Callable[[bytes | orjson.Fragment], dict[str, Any]] | None = None,
    index: PostgresIndexConfig | None = None,
    ttl: TTLConfig | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `conn` | `_pg_internal.Conn` |
| `pipe` | `Pipeline \| None` |
| `deserializer` | `Callable[[bytes \| orjson.Fragment], dict[str, Any]] \| None` |
| `index` | `PostgresIndexConfig \| None` |
| `ttl` | `TTLConfig \| None` |


## 属性 {#properties}

- `supports_ttl`
- `conn`
- `pipe`
- `supports_pipeline`
- `lock`
- `index_config`
- `embeddings`
- `ttl_config`

## 方法 {#methods}

- [`from_conn_string()`](https://reference.langchain.com/python/langgraph.store.postgres/base/PostgresStore/from_conn_string)
- [`sweep_ttl()`](https://reference.langchain.com/python/langgraph.store.postgres/base/PostgresStore/sweep_ttl)
- [`start_ttl_sweeper()`](https://reference.langchain.com/python/langgraph.store.postgres/base/PostgresStore/start_ttl_sweeper)
- [`stop_ttl_sweeper()`](https://reference.langchain.com/python/langgraph.store.postgres/base/PostgresStore/stop_ttl_sweeper)
- [`batch()`](https://reference.langchain.com/python/langgraph.store.postgres/base/PostgresStore/batch)
- [`abatch()`](https://reference.langchain.com/python/langgraph.store.postgres/base/PostgresStore/abatch)
- [`setup()`](https://reference.langchain.com/python/langgraph.store.postgres/base/PostgresStore/setup)
