---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/base
title: base
kind: module
descriptionZh: 检查点序列化、反序列化和数据加密所用的基础协议及兼容层。
qualifiedName: langgraph.checkpoint.serde.base
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/base.py
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

检查点序列化、反序列化和数据加密所用的基础协议及兼容层。

## 函数 {#function}

- <span id="member-maybe_add_typed_methods-0"></span>[`maybe_add_typed_methods`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/maybe_add_typed_methods)：为旧版序列化实现补上 `loads_typed()` 和 `dumps_typed()`，以便向后兼容。

## 类和协议 {#class}

- <span id="member-UntypedSerializerProtocol-0"></span>[`UntypedSerializerProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/UntypedSerializerProtocol)：旧版序列化协议，直接传递字节，不附带类型标签。
- <span id="member-SerializerProtocol-1"></span>[`SerializerProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerProtocol)：对象序列化和反序列化的协议，数据与类型标签一起传递。
- <span id="member-SerializerCompat-2"></span>[`SerializerCompat`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerCompat)：把使用旧版接口的序列化器适配为 `SerializerProtocol`。
- <span id="member-CipherProtocol-3"></span>[`CipherProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/CipherProtocol)：数据加密和解密的协议。
