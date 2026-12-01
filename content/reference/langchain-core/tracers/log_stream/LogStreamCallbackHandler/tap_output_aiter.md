---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/tap_output_aiter"
title: "tap_output_aiter"
qualifiedName: "langchain_core.tracers.log_stream.LogStreamCallbackHandler.tap_output_aiter"
descriptionZh: "包装异步输出迭代器，在逐项产出原有输出的同时，将值写入运行日志。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/log_stream.py#L323"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

包装异步输出迭代器，在逐项产出原有输出的同时，将值写入运行日志。

只有已纳入日志的子运行会在这里追加分块。根运行的分块由 `astream_log()` 处理；没有对应日志项的运行仍会产出原始值。

## 签名 {#signature}

~~~python
async def tap_output_aiter(
    self, run_id: UUID, output: AsyncIterator[T]
) -> AsyncIterator[T]:
~~~

## 参数 {#parameters}

- <span id="run_id"></span>`run_id: UUID`：运行的 ID。
- <span id="output"></span>`output: AsyncIterator[T]`：异步输出迭代器。

## 产出值 {#yields}

逐项产出原异步迭代器中的输出值。
