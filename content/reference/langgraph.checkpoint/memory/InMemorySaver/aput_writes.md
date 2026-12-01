---
source: https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/aput_writes
title: aput_writes
kind: method
descriptionZh: 将检查点的待提交写入异步保存到内存。
qualifiedName: langgraph.checkpoint.memory.InMemorySaver.aput_writes
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/memory/__init__.py#L588
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

将检查点的待提交写入异步保存到内存。

此版本在协程中直接调用 `put_writes()`，并不另开线程。

## 签名 {#signature}

```python
async aput_writes(
    self,
    config: RunnableConfig,
    writes: Sequence[tuple[str, Any]],
    task_id: str,
    task_path: str = "",
) -> None
```

## 参数 {#parameters}

- <span id="config"></span>`config`（`RunnableConfig`）：关联到检查点或待提交写入的运行配置。
- <span id="writes"></span>`writes`（`Sequence[tuple[str, Any]]`）：要保存的写入，每项由通道名称和值组成。
- <span id="task_id"></span>`task_id`（`str`）：产生写入的任务标识。
- <span id="task_path"></span>`task_path`（`str`）：产生写入的任务路径，用于重放排序。

## 返回值 {#returns}

`None`：不返回值。
