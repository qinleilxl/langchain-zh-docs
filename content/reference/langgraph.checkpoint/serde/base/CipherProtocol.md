---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/base/CipherProtocol
title: CipherProtocol
kind: protocol
descriptionZh: 数据加密和解密的协议。
qualifiedName: langgraph.checkpoint.serde.base.CipherProtocol
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/base.py#L51
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

数据加密和解密的协议。

## 签名 {#signature}

```python
class CipherProtocol(Protocol): ...
```

## 继承关系 {#extends}

`Protocol`

## 方法 {#methods}

- <span id="member-encrypt-0"></span>[`encrypt()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/CipherProtocol/encrypt)：加密明文字节，返回由加密算法名称和密文组成的二元组。
- <span id="member-decrypt-1"></span>[`decrypt()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/CipherProtocol/decrypt)：根据加密算法名称解密密文，返回明文字节。
