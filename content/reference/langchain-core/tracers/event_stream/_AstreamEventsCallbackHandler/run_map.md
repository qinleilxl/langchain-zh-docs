---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream/_AstreamEventsCallbackHandler/run_map"
title: "run_map"
qualifiedName: "langchain_core.tracers.event_stream._AstreamEventsCallbackHandler.run_map"
descriptionZh: "从运行 UUID 到 `RunInfo` 的活动运行映射。开始回调写入参数，结束回调通常移除该项并据此生成事件。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py#L123"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从运行 UUID 到 `RunInfo` 的活动运行映射。开始回调写入参数，结束回调通常移除该项并据此生成事件。

## 签名 {#signature}

~~~python
run_map: dict[UUID, RunInfo] = {}
~~~
