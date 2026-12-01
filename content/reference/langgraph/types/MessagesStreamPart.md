---
source: https://reference.langchain.com/python/langgraph/types/MessagesStreamPart
title: MessagesStreamPart
kind: class
descriptionZh: 包含消息片段及元数据的流式数据项。
qualifiedName: langgraph.types.MessagesStreamPart
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/types.py#L298
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

在 `stream_mode="messages"` 模式下发出的流式数据项。

`data` 是 `(message, metadata)` 二元组。`message` 是 `BaseMessage`，例如 `AIMessageChunk`；`metadata` 是字典，含有 `langgraph_step`、`langgraph_node`、`langgraph_triggers` 等键。

## 签名 {#signature}

```python
MessagesStreamPart()
```

## 继承 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    type: Literal['messages'],
    ns: tuple[str, ...],
    data: tuple[AnyMessage, dict[str, Any]],
)
```

| 名称 | 类型 |
|------|------|
| `type` | `Literal['messages']` |
| `ns` | `tuple[str, ...]` |
| `data` | `tuple[AnyMessage, dict[str, Any]]` |


## 属性 {#properties}

- `type`
- `ns`
- `data`
