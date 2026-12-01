---
source: https://reference.langchain.com/python/langgraph.checkpoint.postgres/PostgresSaver
title: PostgresSaver
kind: class
descriptionZh: 将检查点保存到 PostgreSQL 数据库。
qualifiedName: langgraph.checkpoint.postgres.PostgresSaver
version: 3.2.1
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint-postgres/langgraph/checkpoint/postgres/__init__.py#L45
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint-postgres/LICENSE
---

将检查点保存到 PostgreSQL 数据库的检查点保存器。

## 签名 {#signature}

```python
PostgresSaver(
    self,
    conn: _internal.Conn,
    pipe: Pipeline | None = None,
    serde: SerializerProtocol | None = None,
)
```

## 继承 {#extends}

- `BasePostgresSaver`

## 构造函数 {#constructors}

```python
__init__(
    self,
    conn: _internal.Conn,
    pipe: Pipeline | None = None,
    serde: SerializerProtocol | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `conn` | `_internal.Conn` |
| `pipe` | `Pipeline \| None` |
| `serde` | `SerializerProtocol \| None` |


## 属性 {#properties}

- `lock`
- `conn`
- `pipe`
- `supports_pipeline`

## 方法 {#methods}

- [`from_conn_string()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/PostgresSaver/from_conn_string)
- [`setup()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/PostgresSaver/setup)
- [`list()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/PostgresSaver/list)
- [`get_tuple()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/PostgresSaver/get_tuple)
- [`put()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/PostgresSaver/put)
- [`put_writes()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/PostgresSaver/put_writes)
- [`delete_thread()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/PostgresSaver/delete_thread)
- [`prune()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/PostgresSaver/prune)
- [`get_delta_channel_history()`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/PostgresSaver/get_delta_channel_history)
