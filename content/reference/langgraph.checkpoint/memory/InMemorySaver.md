---
source: https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver
title: InMemorySaver
kind: class
descriptionZh: 在内存中保存检查点，适用于调试和测试。
qualifiedName: langgraph.checkpoint.memory.InMemorySaver
version: 4.3.2
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/memory/__init__.py#L34
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
---

将检查点保存在内存中的检查点保存器。

该保存器使用 `defaultdict` 在内存中存储检查点。

## 签名 {#signature}

```python
InMemorySaver(
    self,
    *,
    serde: SerializerProtocol | None = None,
    factory: type[defaultdict] = defaultdict,
)
```

## 说明 {#description}

**注意：**

`InMemorySaver` 仅用于调试或测试。
生产环境建议安装 [`langgraph-checkpoint-postgres`](https://pypi.org/project/langgraph-checkpoint-postgres/)，并使用 `PostgresSaver` 或 `AsyncPostgresSaver`。

使用 LangSmith Deployment 时无需指定检查点保存器，平台会自动使用合适的托管保存器。

**示例：**

```python
import asyncio

from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import StateGraph

builder = StateGraph(int)
builder.add_node("add_one", lambda x: x + 1)
builder.set_entry_point("add_one")
builder.set_finish_point("add_one")

memory = InMemorySaver()
graph = builder.compile(checkpointer=memory)
coro = graph.ainvoke(1, {"configurable": {"thread_id": "thread-1"}})
asyncio.run(coro)  # Output: 2
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `serde` | `SerializerProtocol \| None` | 否 | 用于序列化和反序列化检查点的序列化器（默认值：`None`）。 |

## 继承 {#extends}

- `BaseCheckpointSaver[str]`
- `AbstractContextManager`
- `AbstractAsyncContextManager`

## 构造函数 {#constructors}

```python
__init__(
    self,
    *,
    serde: SerializerProtocol | None = None,
    factory: type[defaultdict] = defaultdict,
) -> None
```

| 名称 | 类型 |
|------|------|
| `serde` | `SerializerProtocol \| None` |
| `factory` | `type[defaultdict]` |


## 属性 {#properties}

- `storage`
- `writes`
- `blobs`
- `stack`

## 方法 {#methods}

- [`get_delta_channel_history()`](https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/get_delta_channel_history)
- [`aget_delta_channel_history()`](https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/aget_delta_channel_history)
- [`get_tuple()`](https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/get_tuple)
- [`list()`](https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/list)
- [`put()`](https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/put)
- [`put_writes()`](https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/put_writes)
- [`delete_thread()`](https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/delete_thread)
- [`aget_tuple()`](https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/aget_tuple)
- [`alist()`](https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/alist)
- [`aput()`](https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/aput)
- [`aput_writes()`](https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/aput_writes)
- [`adelete_thread()`](https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/adelete_thread)
- [`get_next_version()`](https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/get_next_version)
