---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/indexing/in_memory/InMemoryDocumentIndex/top_k"
title: "top_k"
qualifiedName: "langchain_core.indexing.in_memory.InMemoryDocumentIndex.top_k"
descriptionZh: "一次查询最多返回的文档数量。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/in_memory.py#L29"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

一次查询最多返回的文档数量。

默认为 4。查询按匹配次数排序后，取前 `top_k` 篇文档。

## 签名 {#signature}

~~~python
top_k: int = 4
~~~
