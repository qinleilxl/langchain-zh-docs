---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/store"
title: "store"
qualifiedName: "langchain_core.stores.InMemoryBaseStore.store"
descriptionZh: "保存键值对的底层字典。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L181"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

存储键值对的实例字典。构造方法为每个实例创建一个空字典；相关方法从此字典读取、向其写入并从中删除条目。

## 签名 {#signature}

~~~python
store: dict[str, V] = {}
~~~
