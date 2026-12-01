---
title: "valid_namespaces"
kind: "attribute"
descriptionZh: "反序列化时允许的顶层命名空间。"
qualifiedName: "langchain_core.load.load.Reviver.valid_namespaces"
source: "https://reference.langchain.com/python/langchain-core/load/load/Reviver/valid_namespaces"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/load.py#L427"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

反序列化时允许的顶层命名空间。

默认使用 `DEFAULT_NAMESPACES`；如果提供额外命名空间，就把它们接到默认列表之后。校验命名空间不替代校验类的允许名单。

## 签名 {#signature}

~~~python
self.valid_namespaces = (
    [*DEFAULT_NAMESPACES, *valid_namespaces]
    if valid_namespaces
    else DEFAULT_NAMESPACES
)
~~~
