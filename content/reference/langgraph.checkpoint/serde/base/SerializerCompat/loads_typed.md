---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerCompat/loads_typed
title: loads_typed
kind: method
descriptionZh: 忽略输入元组中的类型标签，将字节数据传给旧版 loads() 并返回结果。
qualifiedName: langgraph.checkpoint.serde.base.SerializerCompat.loads_typed
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/base.py#L36
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

忽略输入元组中的类型标签，将字节数据传给旧版 `loads()` 并返回结果。

## 签名 {#signature}

```python
loads_typed(
    self,
    data: tuple[str, bytes],
) -> Any
```
