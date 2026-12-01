---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/encrypted/EncryptedSerializer/dumps_typed
title: dumps_typed
kind: method
descriptionZh: 先将对象序列化，再加密序列化字节。
qualifiedName: langgraph.checkpoint.serde.encrypted.EncryptedSerializer.dumps_typed
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/encrypted.py#L17
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

先将对象序列化，再加密序列化字节。

返回由新类型标签与密文字节构成的二元组；新标签的格式为 `原类型标签+加密算法名称`。

## 签名 {#signature}

```python
dumps_typed(
    self,
    obj: Any,
) -> tuple[str, bytes]
```
