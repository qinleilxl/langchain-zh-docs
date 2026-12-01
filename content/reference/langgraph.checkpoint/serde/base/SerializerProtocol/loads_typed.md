---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerProtocol/loads_typed
title: loads_typed
kind: method
descriptionZh: 根据二元组中的类型标签和字节数据反序列化对象。
qualifiedName: langgraph.checkpoint.serde.base.SerializerProtocol.loads_typed
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/base.py#L26
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

根据二元组中的类型标签和字节数据反序列化对象。

## 签名 {#signature}

```python
loads_typed(
    self,
    data: tuple[str, bytes],
) -> Any
```
