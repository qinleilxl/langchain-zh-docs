---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/stores/ByteStore"
title: "ByteStore"
qualifiedName: "langchain_core.stores.ByteStore"
descriptionZh: "以字符串为键、以字节串为值的 BaseStore 类型别名。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L173"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

这是 [`BaseStore`](https://reference.langchain.com/python/langchain-core/stores/BaseStore) 的类型别名，键类型为 `str`，值类型为 `bytes`。它是接口的参数化形式，不是新的具体存储实现。需要内存实现时，可使用 [`InMemoryByteStore`](https://reference.langchain.com/python/langchain-core/stores/InMemoryByteStore)。

## 签名 {#signature}

~~~python
ByteStore = BaseStore[str, bytes]
~~~
