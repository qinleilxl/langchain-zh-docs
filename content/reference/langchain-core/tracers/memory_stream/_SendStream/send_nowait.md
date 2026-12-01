---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/memory_stream/_SendStream/send_nowait"
title: "send_nowait"
qualifiedName: "langchain_core.tracers.memory_stream._SendStream.send_nowait"
descriptionZh: "在原事件循环上安排将一项写入内存队列。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/memory_stream.py#L100"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在原事件循环上安排将一项写入内存队列。

调用不会阻塞。底层用 `call_soon_threadsafe()` 安排写入，无需等候队列处理。

## 签名 {#signature}

~~~python
def send_nowait(self, item: T) -> None:
~~~

## 参数 {#parameters}

- <span id="item"></span>`item: T`：要写入队列的项。

## 异常 {#raises}

上游 docstring 将事件循环已关闭列为 `RuntimeError`。固定实现会在确认事件循环确已关闭时抑制这个异常；事件循环尚未关闭时则继续抛出。
