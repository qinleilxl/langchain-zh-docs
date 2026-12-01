---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream/_AstreamEventsCallbackHandler/is_tapped"
title: "is_tapped"
qualifiedName: "langchain_core.tracers.event_stream._AstreamEventsCallbackHandler.is_tapped"
descriptionZh: "内部映射，按运行 UUID 记录输出迭代器是否已被监听。用于避免多个监听器或 token 回调重复发送分块事件。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py#L131"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

内部映射，按运行 UUID 记录输出迭代器是否已被监听。用于避免多个监听器或 token 回调重复发送分块事件。

## 签名 {#signature}

~~~python
is_tapped: dict[UUID, Any] = {}
~~~
