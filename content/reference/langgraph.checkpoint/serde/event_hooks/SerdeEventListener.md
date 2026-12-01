---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks/SerdeEventListener
title: SerdeEventListener
kind: alias
descriptionZh: 序列化事件监听器的类型别名：接受一个 SerdeEvent 并返回 None。
qualifiedName: langgraph.checkpoint.serde.event_hooks.SerdeEventListener
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/event_hooks.py#L20
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

序列化事件监听器的类型别名：接受一个 `SerdeEvent` 并返回 `None`。

## 定义 {#signature}

```python
SerdeEventListener = Callable[[SerdeEvent], None]
```
