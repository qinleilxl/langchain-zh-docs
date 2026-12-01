---
source: https://reference.langchain.com/python/langgraph/pregel/_task_status/CONTROL_WRITES
title: CONTROL_WRITES
kind: property
descriptionZh: 标识任务控制记录的通道集合。
qualifiedName: langgraph.pregel._task_status.CONTROL_WRITES
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_task_status.py#L71
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

标识任务控制记录的通道集合。

## 签名 {#signature}

```python
CONTROL_WRITES = frozenset((ERROR, ERROR_SOURCE_NODE, INTERRUPT, RESUME))
```

## 说明 {#notes}

包含 `ERROR`、`ERROR_SOURCE_NODE`、`INTERRUPT` 和 `RESUME`。这些写入说明任务发生了什么，本身不计作任务输出。
