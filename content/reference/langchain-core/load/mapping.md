---
title: "mapping"
kind: "module"
descriptionZh: "维护序列化类路径与实际导入路径之间的映射。"
qualifiedName: "langchain_core.load.mapping"
source: "https://reference.langchain.com/python/langchain-core/load/mapping"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/mapping.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

维护序列化类路径与实际导入路径之间的映射。

映射将 `Serializable` 子类的序列化路径（包括原 `lc_namespace`）转换为该类当前的实际定义路径。即使不同 LangChain 版本中类的位置发生了变化，也能继续读写已知对象。

例如，`AIMessage` 现在定义在 `langchain_core.messages.ai.AIMessage`。过去它定义在 `langchain.schema.messages.AIMessage`，因此历史记录可能使用 `["langchain", "schema", "messages", "AIMessage"]`。映射会把旧路径指向现在的类定义，使新版本能还原旧版本生成的消息。

## 属性 {#properties}

- <span id="member-SERIALIZABLE_MAPPING-0"></span>[`SERIALIZABLE_MAPPING`](https://reference.langchain.com/python/langchain-core/load/mapping/SERIALIZABLE_MAPPING)：从序列化类路径到实际导入路径的映射。
- <span id="member-OLD_CORE_NAMESPACES_MAPPING-1"></span>[`OLD_CORE_NAMESPACES_MAPPING`](https://reference.langchain.com/python/langchain-core/load/mapping/OLD_CORE_NAMESPACES_MAPPING)：兼容旧版 LangChain Core 命名空间的序列化映射。
