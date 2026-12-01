---
title: "ignore_unserializable_fields"
kind: "attribute"
descriptionZh: "是否忽略不可序列化的占位记录。"
qualifiedName: "langchain_core.load.load.Reviver.ignore_unserializable_fields"
source: "https://reference.langchain.com/python/langchain-core/load/load/Reviver/ignore_unserializable_fields"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/load.py#L457"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

是否忽略不可序列化的占位记录。

为 `True` 时，`not_implemented` 记录还原为 `None`；默认抛出 `NotImplementedError`。

## 签名 {#signature}

~~~python
self.ignore_unserializable_fields = ignore_unserializable_fields
~~~
