---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/store"
title: "store"
qualifiedName: "langchain_core.vectorstores.in_memory.InMemoryVectorStore.store"
descriptionZh: "保存向量存储记录的实例字典，以文档 ID 为键。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/in_memory.py#L169"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

保存向量存储记录的实例字典，以文档 ID 为键。

## 签名 {#signature}

```python
store: dict[str, dict[str, Any]] = {}
```

各记录包含 `id`、`vector`、`text` 和 `metadata`。每个实例初始化时创建单独的字典。
