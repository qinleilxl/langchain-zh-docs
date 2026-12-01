---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/_streaming/_StreamingCallbackHandler/tap_output_iter"
title: "tap_output_iter"
qualifiedName: "langchain_core.tracers._streaming._StreamingCallbackHandler.tap_output_iter"
descriptionZh: "供 `astream_log()` 和流式事件内部实现包装同步输出。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/_streaming.py#L27"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

供 `astream_log()` 和流式事件内部实现包装同步输出。

这是协议方法声明，具体如何处理输出分块由实现该协议的回调处理器决定。

## 签名 {#signature}

~~~python
def tap_output_iter(self, run_id: UUID, output: Iterator[T]) -> Iterator[T]:
~~~

## 参数 {#parameters}

- `run_id: UUID`：本次运行的 UUID。
- `output: Iterator[T]`：`Runnable` 的同步输出迭代器。
