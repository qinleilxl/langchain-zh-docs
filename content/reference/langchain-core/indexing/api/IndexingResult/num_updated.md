---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/indexing/api/IndexingResult/num_updated"
title: "num_updated"
qualifiedName: "langchain_core.indexing.api.IndexingResult.num_updated"
descriptionZh: "本次索引重新写入的已有文档数量。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/api.py#L288"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

本次索引重新写入的已有文档数量。

例如，设置 `force_update=True` 后重新写入记录管理器中已存在的文档，会计入此字段。

## 签名 {#signature}

~~~python
num_updated: int
~~~
