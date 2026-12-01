---
source: https://reference.langchain.com/python/langgraph/channels/last_value/LastValue
title: LastValue
kind: class
descriptionZh: 保留最近收到的值的通道，每步最多接收一个值。
qualifiedName: langgraph.channels.last_value.LastValue
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/channels/last_value.py#L20
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

保存最后收到的值。每一步至多接收一个值。

## 签名 {#signature}

```python
LastValue(
    self,
    typ: Any,
    key: str = '',
)
```

## 继承 {#extends}

- `Generic[Value]`
- `BaseChannel[Value, Value, Value]`

## 构造函数 {#constructors}

```python
__init__(
    self,
    typ: Any,
    key: str = '',
) -> None
```

| 名称 | 类型 |
|------|------|
| `typ` | `Any` |
| `key` | `str` |


## 属性 {#properties}

- `value`
- `ValueType`
- `UpdateType`

## 方法 {#methods}

- [`copy()`](https://reference.langchain.com/python/langgraph/channels/last_value/LastValue/copy)
- [`from_checkpoint()`](https://reference.langchain.com/python/langgraph/channels/last_value/LastValue/from_checkpoint)
- [`update()`](https://reference.langchain.com/python/langgraph/channels/last_value/LastValue/update)
- [`get()`](https://reference.langchain.com/python/langgraph/channels/last_value/LastValue/get)
- [`is_available()`](https://reference.langchain.com/python/langgraph/channels/last_value/LastValue/is_available)
- [`checkpoint()`](https://reference.langchain.com/python/langgraph/channels/last_value/LastValue/checkpoint)
