---
title: "AllowedObject"
kind: "alias"
descriptionZh: "反序列化允许名单所用的类类型别名。"
qualifiedName: "langchain_core.load.load.AllowedObject"
source: "https://reference.langchain.com/python/langchain-core/load/load/AllowedObject"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/load.py#L273"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

反序列化允许名单所用的类类型别名。

值须为 `Serializable` 的子类本身，而不是该类的实例，用作 `allowed_objects` 参数的元素。

## 签名 {#signature}

~~~python
AllowedObject = type[Serializable]
~~~
