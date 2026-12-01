---
source: https://reference.langchain.com/python/langchain-core/runnables/schema/EventData
title: EventData
kind: class
descriptionZh: 流式事件关联的数据内容。
qualifiedName: langchain_core.runnables.schema.EventData
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/schema.py#L13
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

流式事件关联的数据内容。

## 签名 {#signature}

```python
class EventData(TypedDict, total=False):
    input: Any
    error: NotRequired[BaseException]
    output: Any
    chunk: Any
    tool_call_id: NotRequired[str | None]

EventData()
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    input: Any,
    error: NotRequired[BaseException],
    output: Any,
    chunk: Any,
    tool_call_id: NotRequired[str | None],
)
```

| 名称 | 类型 |
| ------ | ------ |
| `input` | `Any` |
| `error` | `NotRequired[BaseException]` |
| `output` | `Any` |
| `chunk` | `Any` |
| `tool_call_id` | `NotRequired[str \| None]` |

## 属性 {#properties}

- <span id="member-input-0"></span>[`input`](https://reference.langchain.com/python/langchain-core/runnables/schema/EventData/input)：传给生成此事件的 `Runnable` 的输入。
- <span id="member-error-1"></span>[`error`](https://reference.langchain.com/python/langchain-core/runnables/schema/EventData/error)：`Runnable` 执行过程中出现的错误。
- <span id="member-output-2"></span>[`output`](https://reference.langchain.com/python/langchain-core/runnables/schema/EventData/output)：生成此事件的 `Runnable` 的输出。
- <span id="member-chunk-3"></span>[`chunk`](https://reference.langchain.com/python/langchain-core/runnables/schema/EventData/chunk)：生成此事件的流式输出片段。
- <span id="member-tool_call_id-4"></span>[`tool_call_id`](https://reference.langchain.com/python/langchain-core/runnables/schema/EventData/tool_call_id)：与本次工具执行关联的工具调用 ID。
