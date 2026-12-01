---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerCompat/dumps_typed
title: dumps_typed
kind: method
descriptionZh: 调用旧版 dumps() 序列化对象，返回对象的类型名称与序列化字节。
qualifiedName: langgraph.checkpoint.serde.base.SerializerCompat.dumps_typed
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/base.py#L33
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

调用旧版 `dumps()` 序列化对象，返回对象的类型名称与序列化字节。

## 签名 {#signature}

```python
dumps_typed(
    self,
    obj: Any,
) -> tuple[str, bytes]
```
