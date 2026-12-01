---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerCompat
title: SerializerCompat
kind: class
descriptionZh: 把使用旧版接口的序列化器适配为 SerializerProtocol。
qualifiedName: langgraph.checkpoint.serde.base.SerializerCompat
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/base.py#L29
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

把使用旧版接口的序列化器适配为 `SerializerProtocol`。

序列化时使用对象的 Python 类型名称作为类型标签；反序列化时只把数据部分传给旧接口。

## 签名 {#signature}

```python
SerializerCompat(
    serde: UntypedSerializerProtocol,
)
```

## 继承关系 {#extends}

[`SerializerProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerProtocol)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(self, serde: UntypedSerializerProtocol) -> None
```

- `serde`：要包装的旧版序列化器。

## 属性 {#properties}

- <span id="member-serde-0"></span>[`serde`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerCompat/serde)：适配器持有的旧版序列化器实例。

## 方法 {#methods}

- <span id="member-dumps_typed-0"></span>[`dumps_typed()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerCompat/dumps_typed)：调用旧版 `dumps()` 序列化对象，返回对象的类型名称与序列化字节。
- <span id="member-loads_typed-1"></span>[`loads_typed()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerCompat/loads_typed)：忽略输入元组中的类型标签，将字节数据传给旧版 `loads()` 并返回结果。
