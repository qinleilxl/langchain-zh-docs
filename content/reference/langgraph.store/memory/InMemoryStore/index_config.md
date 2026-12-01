---
source: https://reference.langchain.com/python/langgraph.store/memory/InMemoryStore/index_config
title: index_config
kind: attribute
descriptionZh: 内存存储使用的索引配置。
qualifiedName: langgraph.store.memory.InMemoryStore.index_config
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/memory/__init__.py#L191
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

内存存储使用的索引配置。

未启用语义搜索时为 `None`。提供索引配置时，保存其浅拷贝，并准备供内部使用的字段路径。

## 签名 {#signature}

```python
index_config: IndexConfig | None
```
