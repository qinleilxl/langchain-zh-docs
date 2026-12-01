---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/prune
title: prune
kind: method
descriptionZh: 清理指定线程的检查点。
qualifiedName: langgraph.checkpoint.base.BaseCheckpointSaver.prune
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L398
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

清理指定线程的检查点。

> **增量通道（`DeltaChannel`）：** 自定义实现要考虑增量通道。未创建快照的步骤只在 `channel_values` 留下标记值；重建时由 `get_delta_channel_history()` 沿父链读取 `checkpoint_writes`，直到找到含有 `_DeltaSnapshot` 的祖先。通常每经过 `snapshot_frequency` 次更新才写入一次快照。

如果 `"keep_latest"` 直接丢弃中间检查点及写入，可能切断重建所需的父链。留下来的最新检查点通常不是快照点；增量通道会被重建为空值而不报错，因为 `get_delta_channel_history()` 只会省略 `seed`。使用增量通道时，有以下较安全的做法：

- 从保留的检查点向前遍历。对每个增量通道，在找到包含其 `_DeltaSnapshot` 的最近祖先前，保留沿途的所有检查点及其 `checkpoint_writes`。
- 删除祖先前先重建各增量通道的值，在保留的检查点为每个通道 `k` 写入 `channel_values[k] = _DeltaSnapshot(value)`，然后再清理。
- 未实现以上任一方案前，跳过使用增量通道的线程。

## 签名 {#signature}

```python
prune(
    self,
    thread_ids: Sequence[str],
    *,
    strategy: str = "keep_latest",
) -> None
```

## 参数 {#parameters}

- <span id="thread_ids"></span>`thread_ids`（`Sequence[str]`）：要清理的线程 ID 列表。
- <span id="strategy"></span>`strategy`（`str`）：清理策略。`"keep_latest"` 保留每个命名空间中最新的检查点，具体实现还须考虑重建增量通道所需的祖先；`"delete"` 删除所有检查点。
