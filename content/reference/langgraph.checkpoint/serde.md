---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde
title: serde
kind: module
descriptionZh: LangGraph 检查点的序列化、加密、反序列化事件和通道协议。
qualifiedName: langgraph.checkpoint.serde
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/__init__.py
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

LangGraph 检查点的序列化、加密、反序列化事件和通道协议。

此模块汇总 `langgraph-checkpoint` 提供的序列化接口。下方子模块分别提供基础协议、加密序列化器、事件监听器、MessagePack 序列化器以及通道和任务类型。

## 子模块 {#module}

- <span id="member-base-0"></span>[`base`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base)：检查点序列化、反序列化和数据加密所用的基础协议及兼容层。
- <span id="member-encrypted-1"></span>[`encrypted`](https://reference.langchain.com/python/langgraph.checkpoint/serde/encrypted)：在序列化后加密数据，在反序列化前解密数据。
- <span id="member-jsonplus-2"></span>[`jsonplus`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus)：以 MessagePack 为主要格式的检查点序列化实现，兼容旧版 JSON 数据。
- <span id="member-event_hooks-3"></span>[`event_hooks`](https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks)：注册反序列化允许名单事件的监听器，并向已注册的监听器分发事件。
- <span id="member-types-4"></span>[`types`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types)：检查点与图运行时共用的通道协议、任务发送协议和内部名称。
