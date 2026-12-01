---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/stores/K"
title: "K"
qualifiedName: "langchain_core.stores.K"
descriptionZh: "表示 BaseStore 键类型的类型变量。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L22"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

键类型的泛型参数。它没有显式的上界或类型约束，由调用方在参数化 `BaseStore[K, V]` 时指定。批量读取、写入和删除的键参数使用此类型。

## 签名 {#signature}

~~~python
K = TypeVar('K')
~~~
