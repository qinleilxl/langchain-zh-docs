---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/memory_stream/_SendStream/aclose"
title: "aclose"
qualifiedName: "langchain_core.tracers.memory_stream._SendStream.aclose"
descriptionZh: "异步安排将结束标记写入原事件循环的队列。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/memory_stream.py#L118"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步安排将结束标记写入原事件循环的队列。

这是 `close()` 的可等待包装。读取端会在读到结束标记时停止迭代。

## 签名 {#signature}

~~~python
async def aclose(self) -> None:
~~~
