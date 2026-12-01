---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/pii/_PIIStreamTransformer/process"
title: "process"
qualifiedName: "langchain.agents.middleware.pii._PIIStreamTransformer.process"
descriptionZh: "根据协议事件所属的通道处理消息、工具事件或状态快照；其他事件直接通过。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/pii.py#L92"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

根据协议事件所属的通道处理消息、工具事件或状态快照；其他事件直接通过。

## 签名 {#signature}

```python
def process(
    self,
    event: ProtocolEvent,
) -> bool:
    ...
```
