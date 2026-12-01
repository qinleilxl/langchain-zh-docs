---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/encrypted/EncryptedSerializer/loads_typed
title: loads_typed
kind: method
descriptionZh: 解密后反序列化数据；未加密的记录直接交给底层序列化器。
qualifiedName: langgraph.checkpoint.serde.encrypted.EncryptedSerializer.loads_typed
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/encrypted.py#L26
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

解密后反序列化数据；未加密的记录直接交给底层序列化器。

## 签名 {#signature}

```python
loads_typed(
    self,
    data: tuple[str, bytes],
) -> Any
```
