---
source: https://reference.langchain.com/python/langgraph/pregel/_task_status/TaskStatus/output
title: output
kind: property
descriptionZh: 按记录顺序保存的输出写入。已暂停等待中断恢复的任务没有输出写入；成功但没有其他输出的任务会由执行器记入 NO_WRITES。
qualifiedName: langgraph.pregel._task_status.TaskStatus.output
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_task_status.py#L79
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

按记录顺序保存的输出写入。已暂停等待中断恢复的任务没有输出写入；成功但没有其他输出的任务会由执行器记入 `NO_WRITES`。

## 签名 {#signature}

```python
output: tuple[tuple[str, Any], ...] = ()
```
