---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/PendingWrite
title: PendingWrite
kind: attribute
descriptionZh: 待提交写入的元组类型，依次包含任务 ID、通道名称和值。
qualifiedName: langgraph.checkpoint.base.PendingWrite
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L32
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

待提交写入的元组类型，依次包含任务 ID、通道名称和值。

## 签名 {#signature}

```python
PendingWrite = tuple[str, str, Any]
```
