---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream/_AstreamEventsCallbackHandler/tap_output_iter"
title: "tap_output_iter"
qualifiedName: "langchain_core.tracers.event_stream._AstreamEventsCallbackHandler.tap_output_iter"
descriptionZh: "包装同步输出迭代器，以便逐项产生流式事件。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py#L234"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

包装同步输出迭代器，以便逐项产生流式事件。

第一次监听活动运行时发送分块事件。重复监听时只透传原输出；若第一项读出时运行已不在映射中，只产出该项，不发送事件。

## 签名 {#signature}

~~~python
def tap_output_iter(self, run_id: UUID, output: Iterator[T]) -> Iterator[T]:
~~~

## 参数 {#parameters}

- <span id="run_id"></span>`run_id: UUID`：本次运行的 UUID。
- <span id="output"></span>`output: Iterator[T]`：`Runnable` 的同步输出迭代器。

## 产出值 {#yields}

`Runnable` 产生的输出值。
