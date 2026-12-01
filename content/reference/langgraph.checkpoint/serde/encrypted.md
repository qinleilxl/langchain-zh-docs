---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/encrypted
title: encrypted
kind: module
descriptionZh: 在序列化后加密数据，在反序列化前解密数据。
qualifiedName: langgraph.checkpoint.serde.encrypted
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/encrypted.py
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

在序列化后加密数据，在反序列化前解密数据。

## 类和协议 {#class}

- <span id="member-CipherProtocol-0"></span>[`CipherProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/CipherProtocol)：数据加密和解密的协议。
- <span id="member-SerializerProtocol-1"></span>[`SerializerProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerProtocol)：对象序列化和反序列化的协议，数据与类型标签一起传递。
- <span id="member-JsonPlusSerializer-2"></span>[`JsonPlusSerializer`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/JsonPlusSerializer)：基于 `ormsgpack` 的序列化器，支持可选的备用序列化方式。
- <span id="member-EncryptedSerializer-3"></span>[`EncryptedSerializer`](https://reference.langchain.com/python/langgraph.checkpoint/serde/encrypted/EncryptedSerializer)：利用加密协议对序列化后的字节进行加密，并在读取时解密。
