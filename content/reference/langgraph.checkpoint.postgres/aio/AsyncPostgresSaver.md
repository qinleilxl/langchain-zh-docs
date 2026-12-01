---
source: https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver
title: AsyncPostgresSaver
kind: class
descriptionZh: 以异步方式将检查点保存到 PostgreSQL。
qualifiedName: langgraph.checkpoint.postgres.aio.AsyncPostgresSaver
version: 3.2.1
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint-postgres/langgraph/checkpoint/postgres/aio.py#L45
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint-postgres/LICENSE
---

将检查点异步保存到 PostgreSQL 数据库的检查点保存器。

## 签名 {#signature}

```python
AsyncPostgresSaver(
    self,
    conn: _ainternal.Conn,
    pipe: AsyncPipeline | None = None,
    serde: SerializerProtocol | None = None,
)
```

## 继承 {#extends}

- `BasePostgresSaver`

## 构造函数 {#constructors}

```python
__init__(
    self,
    conn: _ainternal.Conn,
    pipe: AsyncPipeline | None = None,
    serde: SerializerProtocol | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `conn` | `_ainternal.Conn` |
| `pipe` | `AsyncPipeline \| None` |
| `serde` | `SerializerProtocol \| None` |


## 属性 {#properties}

- `lock`
- `conn`
- `pipe`
- `loop`
- `supports_pipeline`

## 方法 {#methods}

- [`from_conn_string()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver/from_conn_string)
- [`setup()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver/setup)
- [`alist()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver/alist)
- [`aget_tuple()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver/aget_tuple)
- [`aput()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver/aput)
- [`aput_writes()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver/aput_writes)
- [`adelete_thread()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver/adelete_thread)
- [`aprune()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver/aprune)
- [`aget_delta_channel_history()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver/aget_delta_channel_history)
- [`list()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver/list)
- [`get_tuple()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver/get_tuple)
- [`put()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver/put)
- [`put_writes()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver/put_writes)
- [`delete_thread()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver/delete_thread)
- [`prune()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver/prune)
- [`get_delta_channel_history()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver/get_delta_channel_history)
