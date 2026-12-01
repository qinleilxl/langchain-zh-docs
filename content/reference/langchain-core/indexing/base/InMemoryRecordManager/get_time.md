---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/get_time"
title: "get_time"
qualifiedName: "langchain_core.indexing.base.InMemoryRecordManager.get_time"
descriptionZh: "获取本机系统的浮点时间戳。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/base.py#L261"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

获取本机系统的浮点时间戳。

返回 `time.time()` 提供的本机系统时间。它是 UNIX 时间戳，以秒计，类型为 `float`。

## 签名 {#signature}

~~~python
def get_time(self) -> float:
~~~

## 返回值 {#returns}

`float`：本机系统当前时间的浮点时间戳。
