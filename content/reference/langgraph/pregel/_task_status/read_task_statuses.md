---
source: https://reference.langchain.com/python/langgraph/pregel/_task_status/read_task_statuses
title: read_task_statuses
kind: function
descriptionZh: 根据待处理写入汇总任务状态，按任务 ID 索引。
qualifiedName: langgraph.pregel._task_status.read_task_statuses
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_task_status.py#L99
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

根据待处理写入汇总任务状态，按任务 ID 索引。

## 签名 {#signature}

```python
def read_task_statuses(
    pending_writes: Iterable[PendingWrite],
) -> dict[str, TaskStatus]: ...
```

## 参数 {#parameters}

- `pending_writes`：当前超步已记录的待处理写入。每项包含任务 ID、通道和值。

## 返回值 {#returns}

以任务 ID 为键、[`TaskStatus`](https://reference.langchain.com/python/langgraph/pregel/_task_status/TaskStatus) 为值的字典；仅包含有写入记录的任务。

## 说明 {#notes}

`NULL_TASK_ID` 的记录属于超步的输入，不代表某个任务的活动，因此会跳过。中断和异常单独记录；其余非控制写入按原顺序归到任务输出。
