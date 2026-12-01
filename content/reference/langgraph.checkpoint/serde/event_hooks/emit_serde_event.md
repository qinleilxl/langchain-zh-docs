---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks/emit_serde_event
title: emit_serde_event
kind: function
descriptionZh: 向所有已注册的监听器发送序列化事件。
qualifiedName: langgraph.checkpoint.serde.event_hooks.emit_serde_event
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/event_hooks.py#L41
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

向所有已注册的监听器发送序列化事件。

每个监听器的异常会单独记录在日志中，不影响其他监听器接收事件。

## 签名 {#signature}

```python
emit_serde_event(
    event: SerdeEvent,
) -> None
```
