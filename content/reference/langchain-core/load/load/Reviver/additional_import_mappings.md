---
title: "additional_import_mappings"
kind: "attribute"
descriptionZh: "调用者提供的额外类路径映射。"
qualifiedName: "langchain_core.load.load.Reviver.additional_import_mappings"
source: "https://reference.langchain.com/python/langchain-core/load/load/Reviver/additional_import_mappings"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/load.py#L432"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

调用者提供的额外类路径映射。

未传入时使用空字典。这些条目会合入 `import_mappings`，同键时以额外映射中的值为准。

## 签名 {#signature}

~~~python
self.additional_import_mappings = additional_import_mappings or {}
~~~
