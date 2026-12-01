---
source: https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph/sync_client
title: sync_client
kind: property
descriptionZh: 同步 LangGraph SDK 客户端。显式传入的客户端优先；如果未传入客户端且给了 url，则据此创建。同步方法要求该客户端已配置。
qualifiedName: langgraph.pregel.remote.RemoteGraph.sync_client
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/remote.py#L181
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

同步 LangGraph SDK 客户端。显式传入的客户端优先；如果未传入客户端且给了 `url`，则据此创建。同步方法要求该客户端已配置。

## 签名 {#signature}

```python
sync_client: SyncLangGraphClient | None
```
