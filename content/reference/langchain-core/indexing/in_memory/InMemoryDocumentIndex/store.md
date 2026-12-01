---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/indexing/in_memory/InMemoryDocumentIndex/store"
title: "store"
qualifiedName: "langchain_core.indexing.in_memory.InMemoryDocumentIndex.store"
descriptionZh: "按 ID 存放文档的字典。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/in_memory.py#L28"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按 ID 存放文档的字典。

默认通过工厂为每个实例创建空字典。

## 签名 {#signature}

~~~python
store: dict[str, Document] = Field(default_factory=dict)
~~~
