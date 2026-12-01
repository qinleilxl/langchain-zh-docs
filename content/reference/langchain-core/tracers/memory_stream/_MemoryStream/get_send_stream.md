---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/memory_stream/_MemoryStream/get_send_stream"
title: "get_send_stream"
qualifiedName: "langchain_core.tracers.memory_stream._MemoryStream.get_send_stream"
descriptionZh: "取得内存通道的写入端。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/memory_stream.py#L184"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

取得内存通道的写入端。

可以从同一线程或另一个线程安排写入，项最终由读取端所在的事件循环排入队列。

## 签名 {#signature}

~~~python
def get_send_stream(self) -> _SendStream[T]:
~~~

## 返回值 {#returns}

通道的 `_SendStream[T]` 写入端。
