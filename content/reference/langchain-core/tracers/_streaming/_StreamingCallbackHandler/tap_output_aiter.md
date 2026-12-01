---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/_streaming/_StreamingCallbackHandler/tap_output_aiter"
title: "tap_output_aiter"
qualifiedName: "langchain_core.tracers._streaming._StreamingCallbackHandler.tap_output_aiter"
descriptionZh: "供 `astream_log()` 和流式事件内部实现包装异步输出。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/_streaming.py#L22"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

供 `astream_log()` 和流式事件内部实现包装异步输出。

这是运行时可检查的协议方法声明。在一些场景中，调用方借此为中间结果产生回调；实际行为由具体处理器实现。

## 签名 {#signature}

~~~python
def tap_output_aiter(
    self, run_id: UUID, output: AsyncIterator[T]
) -> AsyncIterator[T]:
~~~

## 参数 {#parameters}

- `run_id: UUID`：本次运行的 UUID。
- `output: AsyncIterator[T]`：`Runnable` 的异步输出迭代器。
