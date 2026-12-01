---
source: https://reference.langchain.com/python/langgraph/pregel/_task_status/TaskStatus/finished
title: finished
kind: property
descriptionZh: 任务是否被执行器视为已完成。判断依据是存在输出写入，而不是是否没有异常；失败前已写入部分输出的任务也可能被视为已完成。
qualifiedName: langgraph.pregel._task_status.TaskStatus.finished
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_task_status.py#L89
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

任务是否被执行器视为已完成。判断依据是存在输出写入，而不是是否没有异常；失败前已写入部分输出的任务也可能被视为已完成。

## 签名 {#signature}

```python
finished: bool
```
