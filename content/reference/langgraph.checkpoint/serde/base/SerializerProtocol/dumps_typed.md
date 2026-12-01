---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerProtocol/dumps_typed
title: dumps_typed
kind: method
descriptionZh: 将对象序列化，返回由类型标签和字节数据组成的二元组。
qualifiedName: langgraph.checkpoint.serde.base.SerializerProtocol.dumps_typed
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/base.py#L24
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

将对象序列化，返回由类型标签和字节数据组成的二元组。

## 签名 {#signature}

```python
dumps_typed(
    self,
    obj: Any,
) -> tuple[str, bytes]
```
