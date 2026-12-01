---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/memory_stream/_SendStream/send"
title: "send"
qualifiedName: "langchain_core.tracers.memory_stream._SendStream.send"
descriptionZh: "在原事件循环上安排将一项写入内存队列。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/memory_stream.py#L90"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在原事件循环上安排将一项写入内存队列。

这是可等待的协程，不过固定实现只是调用 `send_nowait()` 安排写入，不等待读取方取走此项。

## 签名 {#signature}

~~~python
async def send(self, item: T) -> None:
~~~

## 参数 {#parameters}

- <span id="item"></span>`item: T`：要写入队列的项。
