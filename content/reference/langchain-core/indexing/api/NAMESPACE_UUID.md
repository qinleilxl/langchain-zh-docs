---
kind: "constant"
source: "https://reference.langchain.com/python/langchain-core/indexing/api/NAMESPACE_UUID"
title: "NAMESPACE_UUID"
qualifiedName: "langchain_core.indexing.api.NAMESPACE_UUID"
descriptionZh: "将文档内容和元数据的哈希值映射到 UUID 时使用的固定命名空间。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/api.py#L38"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将文档内容和元数据的哈希值映射到 UUID 时使用的固定命名空间。

此值传给 `uuid.uuid5()` 作为命名空间，使相同输入在相同算法下可生成一致的文档标识。

## 签名 {#signature}

~~~python
NAMESPACE_UUID = uuid.UUID(int=1984)
~~~
