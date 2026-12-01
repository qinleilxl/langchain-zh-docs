---
title: "ALL_SERIALIZABLE_MAPPINGS"
kind: "attribute"
descriptionZh: "当前反序列化逻辑使用的合并映射。"
qualifiedName: "langchain_core.load.load.ALL_SERIALIZABLE_MAPPINGS"
source: "https://reference.langchain.com/python/langchain-core/load/load/ALL_SERIALIZABLE_MAPPINGS"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/load.py#L160"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

当前反序列化逻辑使用的合并映射。

包含当前序列化映射、旧版 Core 路径和其他历史兼容映射。字典的键是序列化记录中的类路径，值是实际导入路径。

## 签名 {#signature}

~~~python
ALL_SERIALIZABLE_MAPPINGS = {
    **SERIALIZABLE_MAPPING,
    **OLD_CORE_NAMESPACES_MAPPING,
    **_OG_SERIALIZABLE_MAPPING,
    **_JS_SERIALIZABLE_MAPPING,
}
~~~
