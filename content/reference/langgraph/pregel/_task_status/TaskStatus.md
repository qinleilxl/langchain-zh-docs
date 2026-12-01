---
source: https://reference.langchain.com/python/langgraph/pregel/_task_status/TaskStatus
title: TaskStatus
kind: class
descriptionZh: 根据当前超步的写入记录得到的单个任务状态。
qualifiedName: langgraph.pregel._task_status.TaskStatus
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_task_status.py#L75
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

根据当前超步的写入记录得到的单个任务状态。

输出写入与控制写入分开记录。是否完成取决于是否存在输出写入，不能仅凭 `RESUME` 或 `ERROR` 判断。缓存命中不经过提交逻辑，可能没有此状态记录。请用 [`read_task_statuses()`](https://reference.langchain.com/python/langgraph/pregel/_task_status/read_task_statuses) 读取任务状态，而不要直接从日志推断。

## 签名 {#signature}

```python
class TaskStatus: ...
```

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    output: tuple[tuple[str, Any], ...] = (),
    interrupts: tuple[Interrupt, ...] = (),
    error: BaseException | None = None,
) -> None: ...
```

## 参数 {#parameters}

- `output`：按记录顺序保存的输出写入。已暂停等待中断恢复的任务没有输出写入；成功但没有其他输出的任务会由执行器记入 `NO_WRITES`。
- `interrupts`：任务最近一次记录的中断，不区分是否已收到恢复值。需要等待恢复的中断请查看 `pending_interrupts`。
- `error`：为任务记录的异常；没有记录时为 `None`。

## 属性 {#properties}

- <span id="member-output-0"></span>[`output`](https://reference.langchain.com/python/langgraph/pregel/_task_status/TaskStatus/output)：按记录顺序保存的输出写入。
- <span id="member-interrupts-1"></span>[`interrupts`](https://reference.langchain.com/python/langgraph/pregel/_task_status/TaskStatus/interrupts)：任务最近一次记录的中断，不区分是否已收到恢复值。
- <span id="member-error-2"></span>[`error`](https://reference.langchain.com/python/langgraph/pregel/_task_status/TaskStatus/error)：为任务记录的异常；没有记录时为 `None`。
- <span id="member-finished-3"></span>[`finished`](https://reference.langchain.com/python/langgraph/pregel/_task_status/TaskStatus/finished)：任务是否被执行器视为已完成。
- <span id="member-pending_interrupts-4"></span>[`pending_interrupts`](https://reference.langchain.com/python/langgraph/pregel/_task_status/TaskStatus/pending_interrupts)：仍在等待恢复值的中断。
