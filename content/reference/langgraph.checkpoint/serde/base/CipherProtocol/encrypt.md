---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/base/CipherProtocol/encrypt
title: encrypt
kind: method
descriptionZh: 加密明文字节，返回由加密算法名称和密文组成的二元组。
qualifiedName: langgraph.checkpoint.serde.base.CipherProtocol.encrypt
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/base.py#L58
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

加密明文字节，返回由加密算法名称和密文组成的二元组。

## 签名 {#signature}

```python
encrypt(
    self,
    plaintext: bytes,
) -> tuple[str, bytes]
```
