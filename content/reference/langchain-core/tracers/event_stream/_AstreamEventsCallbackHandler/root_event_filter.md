---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream/_AstreamEventsCallbackHandler/root_event_filter"
title: "root_event_filter"
qualifiedName: "langchain_core.tracers.event_stream._AstreamEventsCallbackHandler.root_event_filter"
descriptionZh: "根据名称、类型和标签的纳入及排除条件决定事件是否进入流的筛选器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py#L134"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

根据名称、类型和标签的纳入及排除条件决定事件是否进入流的筛选器。

## 签名 {#signature}

~~~python
root_event_filter = _RootEventFilter(
    include_names=include_names,
    include_types=include_types,
    include_tags=include_tags,
    exclude_names=exclude_names,
    exclude_types=exclude_types,
    exclude_tags=exclude_tags,
)
~~~
