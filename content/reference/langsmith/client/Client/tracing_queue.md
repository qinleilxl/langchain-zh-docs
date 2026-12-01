---
source: "https://reference.langchain.com/python/langsmith/client/Client/tracing_queue"
title: "tracing_queue"
kind: "attribute"
descriptionZh: "存放待后台发送的链路操作的优先队列。未启用自动批处理时为 `None`。"
qualifiedName: "langsmith.client.Client.tracing_queue"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L1405"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

存放待后台发送的链路操作的优先队列。未启用自动批处理时为 `None`。

## 签名 {#signature}

```python
tracing_queue: Optional[PriorityQueue] = PriorityQueue(maxsize=queue_maxsize)
```

签名中的赋值来自客户端初始化，具体取值由配置决定。
