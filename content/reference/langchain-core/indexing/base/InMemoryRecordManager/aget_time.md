---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/aget_time"
title: "aget_time"
qualifiedName: "langchain_core.indexing.base.InMemoryRecordManager.aget_time"
descriptionZh: "通过异步接口获取本机系统的浮点时间戳。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/base.py#L265"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

通过异步接口获取本机系统的浮点时间戳。

异步接口直接调用同步的 [`get_time()`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/get_time)，返回相同类型的时间戳。

## 签名 {#signature}

~~~python
async def aget_time(self) -> float:
~~~

## 返回值 {#returns}

`float`：本机系统当前时间的浮点时间戳。
