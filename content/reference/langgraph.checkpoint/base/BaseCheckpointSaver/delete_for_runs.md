---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/delete_for_runs
title: delete_for_runs
kind: method
descriptionZh: 删除指定运行的全部检查点和关联写入。
qualifiedName: langgraph.checkpoint.base.BaseCheckpointSaver.delete_for_runs
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L355
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

删除指定运行的全部检查点和关联写入。

> **增量通道（`DeltaChannel`）：** 对于仍在使用的线程，如果删除某次运行产生的祖先 `checkpoint_writes` 或唯一可用的 `_DeltaSnapshot`，依赖这些数据的通道便无法重建。安全的处理策略见 [`prune()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/prune)。

## 签名 {#signature}

```python
delete_for_runs(
    self,
    run_ids: Sequence[str],
) -> None
```

## 参数 {#parameters}

- <span id="run_ids"></span>`run_ids`（`Sequence[str]`）：要清理其检查点的运行 ID 列表。
