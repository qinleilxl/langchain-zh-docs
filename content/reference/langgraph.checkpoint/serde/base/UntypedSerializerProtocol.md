---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/base/UntypedSerializerProtocol
title: UntypedSerializerProtocol
kind: protocol
descriptionZh: 旧版序列化协议，直接传递字节，不附带类型标签。
qualifiedName: langgraph.checkpoint.serde.base.UntypedSerializerProtocol
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/base.py#L6
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

旧版序列化协议，直接传递字节，不附带类型标签。

## 签名 {#signature}

```python
class UntypedSerializerProtocol(Protocol): ...
```

## 继承关系 {#extends}

`Protocol`

## 方法 {#methods}

- <span id="member-dumps-0"></span>[`dumps()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/UntypedSerializerProtocol/dumps)：序列化对象并返回字节数据。
- <span id="member-loads-1"></span>[`loads()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/UntypedSerializerProtocol/loads)：从字节数据还原对象。
