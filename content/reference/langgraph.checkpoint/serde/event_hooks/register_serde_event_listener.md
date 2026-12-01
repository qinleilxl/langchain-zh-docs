---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks/register_serde_event_listener
title: register_serde_event_listener
kind: function
descriptionZh: 注册一个反序列化允许名单事件的监听器。
qualifiedName: langgraph.checkpoint.serde.event_hooks.register_serde_event_listener
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/event_hooks.py#L26
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

注册一个反序列化允许名单事件的监听器。

返回一个无参数的函数，调用它即可取消注册。

## 签名 {#signature}

```python
register_serde_event_listener(
    listener: SerdeEventListener,
) -> Callable[[], None]
```
