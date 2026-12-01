---
source: https://reference.langchain.com/python/langgraph/pregel/_task_status/TaskStatus/interrupts
title: interrupts
kind: property
descriptionZh: 任务最近一次记录的中断，不区分是否已收到恢复值。需要等待恢复的中断请查看 pending_interrupts。
qualifiedName: langgraph.pregel._task_status.TaskStatus.interrupts
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_task_status.py#L82
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

任务最近一次记录的中断，不区分是否已收到恢复值。需要等待恢复的中断请查看 `pending_interrupts`。

## 签名 {#signature}

```python
interrupts: tuple[Interrupt, ...] = ()
```
