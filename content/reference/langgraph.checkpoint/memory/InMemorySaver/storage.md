---
source: https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/storage
title: storage
kind: attribute
descriptionZh: 保存检查点记录的实例映射。
qualifiedName: langgraph.checkpoint.memory.InMemorySaver.storage
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/memory/__init__.py#L93
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

保存检查点记录的实例映射。

依次按线程 ID、检查点命名空间和检查点 ID 索引。每条记录包含序列化后的检查点、序列化后的元数据及可选的父检查点 ID。

## 签名 {#signature}

```python
storage: defaultdict[str, dict[str, dict[str, tuple[tuple[str, bytes], tuple[str, bytes], str | None]]]]
```
