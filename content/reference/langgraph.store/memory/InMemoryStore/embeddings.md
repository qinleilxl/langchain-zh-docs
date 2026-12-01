---
source: https://reference.langchain.com/python/langgraph.store/memory/InMemoryStore/embeddings
title: embeddings
kind: attribute
descriptionZh: 为内存存储生成向量的嵌入实现。
qualifiedName: langgraph.store.memory.InMemoryStore.embeddings
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/memory/__init__.py#L194
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

为内存存储生成向量的嵌入实现。

启用语义搜索时由索引配置中的 `embed` 初始化。未配置索引时为 `None`。

## 签名 {#signature}

```python
embeddings: Embeddings | None
```
