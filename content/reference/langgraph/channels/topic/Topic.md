---
source: https://reference.langchain.com/python/langgraph/channels/topic/Topic
title: Topic
kind: class
descriptionZh: 可配置的发布订阅通道，支持跨步骤累积值。
qualifiedName: langgraph.channels.topic.Topic
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/channels/topic.py#L23
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

可配置的发布订阅主题。

## 签名 {#signature}

```python
Topic(
    self,
    typ: type[Value],
    accumulate: bool = False,
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `typ` | `type[Value]` | 是 | 通道中保存的值的类型。 |
| `accumulate` | `bool` | 否 | 是否跨步骤累积值。为 `False` 时，每一步结束后都会清空通道（默认值：`False`）。 |

## 继承 {#extends}

- `Generic[Value]`
- `BaseChannel[Sequence[Value], Value | list[Value], list[Value]]`

## 构造函数 {#constructors}

```python
__init__(
    self,
    typ: type[Value],
    accumulate: bool = False,
) -> None
```

| 名称 | 类型 |
|------|------|
| `typ` | `type[Value]` |
| `accumulate` | `bool` |


## 属性 {#properties}

- `accumulate`
- `values`
- `ValueType`
- `UpdateType`

## 方法 {#methods}

- [`copy()`](https://reference.langchain.com/python/langgraph/channels/topic/Topic/copy)
- [`checkpoint()`](https://reference.langchain.com/python/langgraph/channels/topic/Topic/checkpoint)
- [`from_checkpoint()`](https://reference.langchain.com/python/langgraph/channels/topic/Topic/from_checkpoint)
- [`update()`](https://reference.langchain.com/python/langgraph/channels/topic/Topic/update)
- [`get()`](https://reference.langchain.com/python/langgraph/channels/topic/Topic/get)
- [`is_available()`](https://reference.langchain.com/python/langgraph/channels/topic/Topic/is_available)
