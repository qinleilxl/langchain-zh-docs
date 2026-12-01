---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/delete_keys"
title: "delete_keys"
qualifiedName: "langchain_core.indexing.base.InMemoryRecordManager.delete_keys"
descriptionZh: "删除给定键对应的记录。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/base.py#L415"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

删除给定键对应的记录。

删除当前实例中给定的键；忽略不存在的键。

## 签名 {#signature}

~~~python
def delete_keys(self, keys: Sequence[str]) -> None:
~~~

## 参数 {#parameters}

- <span id="keys"></span>`keys`：要删除的记录键序列。
