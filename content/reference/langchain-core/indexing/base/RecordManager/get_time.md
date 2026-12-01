---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager/get_time"
title: "get_time"
qualifiedName: "langchain_core.indexing.base.RecordManager.get_time"
descriptionZh: "获取服务器当前的高精度时间戳。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/base.py#L76"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

获取服务器当前的高精度时间戳。

请从存储数据的服务器获取时间，确保时钟单调。否则，清理过时文档时可能丢失数据。

## 签名 {#signature}

~~~python
def get_time(self) -> float:
~~~

## 返回值 {#returns}

`float`：服务器当前时间的浮点时间戳。
