---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/memory_stream/_SendStream/close"
title: "close"
qualifiedName: "langchain_core.tracers.memory_stream._SendStream.close"
descriptionZh: "在原事件循环上安排将结束标记写入队列。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/memory_stream.py#L122"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在原事件循环上安排将结束标记写入队列。

调用不会阻塞，也不关闭事件循环本身。已经排入队列的早先项目仍可在结束标记之前被读取。

## 签名 {#signature}

~~~python
def close(self) -> None:
~~~

## 异常 {#raises}

上游 docstring 将事件循环已关闭列为 `RuntimeError`。固定实现只在事件循环尚未关闭时重新抛出异常。
