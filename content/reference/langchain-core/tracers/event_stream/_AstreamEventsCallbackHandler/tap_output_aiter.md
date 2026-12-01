---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream/_AstreamEventsCallbackHandler/tap_output_aiter"
title: "tap_output_aiter"
qualifiedName: "langchain_core.tracers.event_stream._AstreamEventsCallbackHandler.tap_output_aiter"
descriptionZh: "包装 `Runnable` 的异步输出迭代器并生成流式事件。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py#L179"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

包装 `Runnable` 的异步输出迭代器并生成流式事件。

等待第一项并检查运行是否仍在活动映射中。第一次监听该运行时，为输出分块发出 `on_<run_type>_stream` 事件，再逐项产出原始分块。已有监听时只透传；如果运行已不在映射中，则只产出已经读取的第一项。

## 签名 {#signature}

~~~python
async def tap_output_aiter(
    self, run_id: UUID, output: AsyncIterator[T]
) -> AsyncIterator[T]:
~~~

## 参数 {#parameters}

- <span id="run_id"></span>`run_id: UUID`：本次运行的 UUID。
- <span id="output"></span>`output: AsyncIterator[T]`：`Runnable` 的异步输出迭代器。

## 产出值 {#yields}

`Runnable` 产生的输出值。
