---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/stores/V"
title: "V"
qualifiedName: "langchain_core.stores.V"
descriptionZh: "表示键值存储中值类型的类型变量。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L23"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

值类型的泛型参数。它没有显式的上界或类型约束，由调用方在参数化 `BaseStore[K, V]` 或 `InMemoryBaseStore[V]` 时指定。批量获取的结果还允许用 `None` 表示键不存在。

## 签名 {#signature}

~~~python
V = TypeVar('V')
~~~
