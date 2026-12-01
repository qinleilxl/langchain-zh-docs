---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointTuple/pending_writes
title: pending_writes
kind: attribute
descriptionZh: 与此检查点关联的待提交写入。
qualifiedName: langgraph.checkpoint.base.CheckpointTuple.pending_writes
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L147
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

与此检查点关联的待提交写入。

未提供时默认是 `None`。

## 签名 {#signature}

```python
pending_writes: list[PendingWrite] | None = None
```
