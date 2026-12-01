---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/exists"
title: "exists"
qualifiedName: "langchain_core.indexing.base.InMemoryRecordManager.exists"
descriptionZh: "检查给定的键是否已有记录。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/base.py#L330"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

检查给定的键是否已有记录。

在当前实例的字典中检查键是否存在。

## 签名 {#signature}

~~~python
def exists(self, keys: Sequence[str]) -> list[bool]:
~~~

## 参数 {#parameters}

- <span id="keys"></span>`keys`：要检查的记录键序列。

## 返回值 {#returns}

`list[bool]`：按输入顺序返回每个键的存在状态。
