---
title: "allowed_class_paths"
kind: "attribute"
descriptionZh: "允许实例化的类路径元组集合。"
qualifiedName: "langchain_core.load.load.Reviver.allowed_class_paths"
source: "https://reference.langchain.com/python/langchain-core/load/load/Reviver/allowed_class_paths"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/load.py#L445"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

允许实例化的类路径元组集合。

从预设级别或明确传入的类列表计算，可以包含映射到同一实现的历史类路径。预设模式下，额外映射的键和值也会加入此集合。

## 签名 {#signature}

~~~python
self.allowed_class_paths: set[tuple[str, ...]] | None = (
    _get_default_allowed_class_paths(allowed_objects).copy()
)
~~~
