---
title: "import_mappings"
kind: "attribute"
descriptionZh: "还原对象时使用的类路径映射。"
qualifiedName: "langchain_core.load.load.Reviver.import_mappings"
source: "https://reference.langchain.com/python/langchain-core/load/load/Reviver/import_mappings"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/load.py#L433"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

还原对象时使用的类路径映射。

含内置映射；如提供了额外映射，则以额外映射覆盖其中的同名键。

## 签名 {#signature}

~~~python
self.import_mappings = (
    {
        **ALL_SERIALIZABLE_MAPPINGS,
        **self.additional_import_mappings,
    }
    if self.additional_import_mappings
    else ALL_SERIALIZABLE_MAPPINGS
)
~~~
