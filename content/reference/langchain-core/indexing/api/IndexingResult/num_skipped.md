---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/indexing/api/IndexingResult/num_skipped"
title: "num_skipped"
qualifiedName: "langchain_core.indexing.api.IndexingResult.num_skipped"
descriptionZh: "本次索引跳过写入的文档数量。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/api.py#L292"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

本次索引跳过写入的文档数量。

包括已在索引中且不必重新写入的文档，也包括在同一批次中去重时剔除的文档。

## 签名 {#signature}

~~~python
num_skipped: int
~~~
