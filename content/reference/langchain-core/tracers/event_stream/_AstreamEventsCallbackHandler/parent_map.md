---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream/_AstreamEventsCallbackHandler/parent_map"
title: "parent_map"
qualifiedName: "langchain_core.tracers.event_stream._AstreamEventsCallbackHandler.parent_map"
descriptionZh: "从运行 UUID 到父运行 UUID 的映射，保存时间长于活动运行映射。父运行可能先结束并从 `run_map` 移除，但子运行仍可从此映射生成 `parent_ids`。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py#L129"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从运行 UUID 到父运行 UUID 的映射，保存时间长于活动运行映射。父运行可能先结束并从 `run_map` 移除，但子运行仍可从此映射生成 `parent_ids`。

## 签名 {#signature}

~~~python
parent_map: dict[UUID, UUID | None] = {}
~~~
