---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/memory_stream/_MemoryStream/get_receive_stream"
title: "get_receive_stream"
qualifiedName: "langchain_core.tracers.memory_stream._MemoryStream.get_receive_stream"
descriptionZh: "取得内存通道的读取端。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/memory_stream.py#L194"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

取得内存通道的读取端。

异步迭代返回值可依次读取写入项，并在遇到结束标记时停止。读取端应在通道指定的事件循环中使用。

## 签名 {#signature}

~~~python
def get_receive_stream(self) -> _ReceiveStream[T]:
~~~

## 返回值 {#returns}

通道的 `_ReceiveStream[T]` 读取端。
