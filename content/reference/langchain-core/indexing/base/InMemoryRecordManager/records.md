---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/records"
title: "records"
qualifiedName: "langchain_core.indexing.base.InMemoryRecordManager.records"
descriptionZh: "由记录键映射到分组和写入时间的字典。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/base.py#L252"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

由记录键映射到分组和写入时间的字典。

初始化时为空。每条记录包括 [`group_id`](https://reference.langchain.com/python/langchain-core/indexing/base/_Record/group_id) 和 [`updated_at`](https://reference.langchain.com/python/langchain-core/indexing/base/_Record/updated_at)。

## 签名 {#signature}

~~~python
self.records: dict[str, _Record] = {}
~~~
