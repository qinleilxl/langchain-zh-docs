---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/aprune
title: aprune
kind: method
descriptionZh: 异步清理指定线程的检查点。
qualifiedName: langgraph.checkpoint.base.BaseCheckpointSaver.aprune
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L585
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

异步清理指定线程的检查点。

> **增量通道（`DeltaChannel`）：** 参见 [`prune()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/prune)。使用 `"keep_latest"` 时，不可移除保留的检查点与最近 `_DeltaSnapshot` 祖先之间的必要检查点或写入，否则增量通道可能在不报错的情况下被重建为空值。

## 签名 {#signature}

```python
async aprune(
    self,
    thread_ids: Sequence[str],
    *,
    strategy: str = "keep_latest",
) -> None
```

## 参数 {#parameters}

- <span id="thread_ids"></span>`thread_ids`（`Sequence[str]`）：要清理的线程 ID 列表。
- <span id="strategy"></span>`strategy`（`str`）：清理策略。`"keep_latest"` 保留每个命名空间中最新的检查点，具体实现还须考虑重建增量通道所需的祖先；`"delete"` 删除所有检查点。
