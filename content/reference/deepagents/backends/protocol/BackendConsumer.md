---
source: https://reference.langchain.com/python/deepagents/backends/protocol/BackendConsumer
title: BackendConsumer
kind: protocol
descriptionZh: 供使用智能体文件后端的中间件实现的协议。
qualifiedName: deepagents.backends.protocol.BackendConsumer
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L809
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

供使用智能体文件后端的中间件实现的协议。

[`create_deep_agent`](https://reference.langchain.com/python/deepagents/graph/create_deep_agent) 会在每个提供 `bind_backend` 的中间件上调用该方法，传入文件工具所使用的同一个后端。

## 签名 {#signature}

```python
BackendConsumer()
```

## 继承 {#extends}

`typing.Protocol`

## 方法 {#methods}

- <span id="member-bind_backend-0"></span>[`bind_backend()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendConsumer/bind_backend)：接收智能体使用的文件后端。
