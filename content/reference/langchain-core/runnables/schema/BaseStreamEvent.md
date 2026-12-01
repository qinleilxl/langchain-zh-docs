---
source: https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent
title: BaseStreamEvent
kind: class
descriptionZh: 组件运行时生成的流式事件。
qualifiedName: langchain_core.runnables.schema.BaseStreamEvent
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/schema.py#L56
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

组件运行时生成的流式事件。

`astream_events` 方法生成的流式事件结构。

## 签名 {#signature}

```python
class BaseStreamEvent(TypedDict):
    event: str
    run_id: str
    tags: NotRequired[list[str]]
    metadata: NotRequired[dict[str, Any]]
    parent_ids: Sequence[str]

BaseStreamEvent()
```

## 说明 {#description}

**示例：**

```python
from langchain_core.runnables import RunnableLambda

async def reverse(s: str) -> str:
    return s[::-1]

chain = RunnableLambda(func=reverse)

events = [event async for event in chain.astream_events("hello")]

# Will produce the following events
# (where some fields have been omitted for brevity):
[
    {
        "data": {"input": "hello"},
        "event": "on_chain_start",
        "metadata": {},
        "name": "reverse",
        "tags": [],
    },
    {
        "data": {"chunk": "olleh"},
        "event": "on_chain_stream",
        "metadata": {},
        "name": "reverse",
        "tags": [],
    },
    {
        "data": {"output": "olleh"},
        "event": "on_chain_end",
        "metadata": {},
        "name": "reverse",
        "tags": [],
    },
]
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    event: str,
    run_id: str,
    tags: NotRequired[list[str]],
    metadata: NotRequired[dict[str, Any]],
    parent_ids: Sequence[str],
)
```

| 名称 | 类型 |
| ------ | ------ |
| `event` | `str` |
| `run_id` | `str` |
| `tags` | `NotRequired[list[str]]` |
| `metadata` | `NotRequired[dict[str, Any]]` |
| `parent_ids` | `Sequence[str]` |

## 属性 {#properties}

- <span id="member-event-0"></span>[`event`](https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/event)：事件名称遵循格式 `on_[runnable_type]_(start|stream|end)`。
- <span id="member-run_id-1"></span>[`run_id`](https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/run_id)：随机生成的标识符，用于追踪该 `Runnable` 的运行。
- <span id="member-tags-2"></span>[`tags`](https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/tags)：生成此事件的 `Runnable` 所关联的标签。
- <span id="member-metadata-3"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/metadata)：生成此事件的 `Runnable` 所关联的元数据。
- <span id="member-parent_ids-4"></span>[`parent_ids`](https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/parent_ids)：与此事件关联的父级运行标识符列表。
