---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/base/CipherProtocol/decrypt
title: decrypt
kind: method
descriptionZh: 根据加密算法名称解密密文，返回明文字节。
qualifiedName: langgraph.checkpoint.serde.base.CipherProtocol.decrypt
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/base.py#L62
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

根据加密算法名称解密密文，返回明文字节。

## 签名 {#signature}

```python
decrypt(
    self,
    ciphername: str,
    ciphertext: bytes,
) -> bytes
```
