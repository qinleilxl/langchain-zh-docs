---
source: https://reference.langchain.com/python/langgraph.checkpoint.sqlite/SqliteSaver
title: SqliteSaver
kind: class
descriptionZh: 将检查点保存到 SQLite，适用于轻量同步场景。
qualifiedName: langgraph.checkpoint.sqlite.SqliteSaver
version: 3.1.3
codeSource: https://github.com/langchain-ai/langgraph/blob/5bd231cbfd913e05ebc662f519eb9a655bc766df/libs/checkpoint-sqlite/langgraph/checkpoint/sqlite/__init__.py#L49
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/5bd231cbfd913e05ebc662f519eb9a655bc766df/libs/checkpoint-sqlite/LICENSE
---

将检查点存入 SQLite 数据库的检查点保存器。

## 签名 {#signature}

```python
SqliteSaver(
    self,
    conn: sqlite3.Connection,
    *,
    serde: SerializerProtocol | None = None,
)
```

## 说明 {#description}

**注意：**

此类适用于轻量级的同步场景，例如演示和小型项目，不适合扩展到多线程场景。需要类似的异步 SQLite 保存器时，可以考虑 [`AsyncSqliteSaver`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/aio/AsyncSqliteSaver)。

**示例：**

```pycon
>>> import sqlite3
>>> from langgraph.checkpoint.sqlite import SqliteSaver
>>> from langgraph.graph import StateGraph
>>>
>>> builder = StateGraph(int)
>>> builder.add_node("add_one", lambda x: x + 1)
>>> builder.set_entry_point("add_one")
>>> builder.set_finish_point("add_one")
>>> # Create a new SqliteSaver instance
>>> # Note: check_same_thread=False is OK as the implementation uses a lock
>>> # to ensure thread safety.
>>> conn = sqlite3.connect("checkpoints.sqlite", check_same_thread=False)
>>> memory = SqliteSaver(conn)
>>> graph = builder.compile(checkpointer=memory)
>>> config = {"configurable": {"thread_id": "1"}}
>>> graph.get_state(config)
>>> result = graph.invoke(3, config)
>>> graph.get_state(config)
StateSnapshot(values=4, next=(), config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '0c62ca34-ac19-445d-bbb0-5b4984975b2a'}}, parent_config=None)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `conn` | `sqlite3.Connection` | 是 | SQLite 数据库连接。 |
| `serde` | `Optional[SerializerProtocol]` | 否 | 用于序列化和反序列化检查点的序列化器。省略时使用 `JsonPlusSerializerCompat`（形参默认值：`None`）。 |

## 继承 {#extends}

- `BaseCheckpointSaver[str]`

## 构造函数 {#constructors}

```python
__init__(
    self,
    conn: sqlite3.Connection,
    *,
    serde: SerializerProtocol | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `conn` | `sqlite3.Connection` |
| `serde` | `SerializerProtocol \| None` |


## 属性 {#properties}

- `conn`
- `is_setup`
- `jsonplus_serde`
- `lock`

## 方法 {#methods}

- [`from_conn_string()`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/SqliteSaver/from_conn_string)
- [`setup()`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/SqliteSaver/setup)
- [`cursor()`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/SqliteSaver/cursor)
- [`get_tuple()`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/SqliteSaver/get_tuple)
- [`list()`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/SqliteSaver/list)
- [`put()`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/SqliteSaver/put)
- [`put_writes()`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/SqliteSaver/put_writes)
- [`delete_thread()`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/SqliteSaver/delete_thread)
- [`get_delta_channel_history()`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/SqliteSaver/get_delta_channel_history)
- [`aget_tuple()`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/SqliteSaver/aget_tuple)
- [`alist()`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/SqliteSaver/alist)
- [`aput()`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/SqliteSaver/aput)
- [`get_next_version()`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/SqliteSaver/get_next_version)
