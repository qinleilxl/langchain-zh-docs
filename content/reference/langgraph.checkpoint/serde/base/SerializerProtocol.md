---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerProtocol
title: SerializerProtocol
kind: protocol
descriptionZh: 对象序列化和反序列化的协议，数据与类型标签一起传递。
qualifiedName: langgraph.checkpoint.serde.base.SerializerProtocol
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/base.py#L14
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

对象序列化和反序列化的协议，数据与类型标签一起传递。

`dumps_typed()` 把对象序列化为 `(类型标签, 字节数据)`；`loads_typed()` 根据这一二元组还原对象。实现可以用 `pickle`、`json` 或 `orjson` 等模块作为底层编解码器。

## 签名 {#signature}

```python
@runtime_checkable
class SerializerProtocol(Protocol): ...
```

## 继承关系 {#extends}

`Protocol`

## 方法 {#methods}

- <span id="member-dumps_typed-0"></span>[`dumps_typed()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerProtocol/dumps_typed)：将对象序列化，返回由类型标签和字节数据组成的二元组。
- <span id="member-loads_typed-1"></span>[`loads_typed()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerProtocol/loads_typed)：根据二元组中的类型标签和字节数据反序列化对象。
