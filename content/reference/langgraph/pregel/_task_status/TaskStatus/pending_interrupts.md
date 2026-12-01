---
source: https://reference.langchain.com/python/langgraph/pregel/_task_status/TaskStatus/pending_interrupts
title: pending_interrupts
kind: property
descriptionZh: 仍在等待恢复值的中断。任务已完成时返回空元组，否则返回记录的中断。
qualifiedName: langgraph.pregel._task_status.TaskStatus.pending_interrupts
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_task_status.py#L94
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

仍在等待恢复值的中断。任务已完成时返回空元组，否则返回记录的中断。

## 签名 {#signature}

```python
pending_interrupts: tuple[Interrupt, ...]
```
