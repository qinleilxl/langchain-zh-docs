---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/adelete_for_runs
title: adelete_for_runs
kind: method
descriptionZh: 异步删除指定运行的全部检查点和关联写入。
qualifiedName: langgraph.checkpoint.base.BaseCheckpointSaver.adelete_for_runs
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L547
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

异步删除指定运行的全部检查点和关联写入。

> **增量通道（`DeltaChannel`）：** 与 [`delete_for_runs()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/delete_for_runs) 一样，删除仍在使用的线程中从链头到最近 `_DeltaSnapshot` 祖先之间的必要写入，会破坏该增量通道的状态，且可能不报错。

## 签名 {#signature}

```python
async adelete_for_runs(
    self,
    run_ids: Sequence[str],
) -> None
```

## 参数 {#parameters}

- <span id="run_ids"></span>`run_ids`（`Sequence[str]`）：要清理其检查点的运行 ID 列表。
