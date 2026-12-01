---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointMetadata/counters_since_delta_snapshot
title: counters_since_delta_snapshot
kind: attribute
descriptionZh: 各通道在上一次写入 _DeltaSnapshot 后的计数。
qualifiedName: langgraph.checkpoint.base.CheckpointMetadata.counters_since_delta_snapshot
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L64
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

各通道在上一次写入 `_DeltaSnapshot` 后的计数。

> **测试版：** 此元数据由 `DeltaChannel` 使用。接口稳定前，键名和内容均可能变化。

每个通道名称映射到一个 `(updates, supersteps)` 元组：

- 索引 `0`（`updates`）：上次快照后向此通道写入过的超步数。
- 索引 `1`（`supersteps`）：上次快照后经过的全部超步数，无论该通道是否有写入。

当 `updates >= ch.snapshot_frequency` 或 `supersteps >= DELTA_MAX_SUPERSTEPS_SINCE_SNAPSHOT` 任一条件成立时，生成快照。系统级上限默认是 5000，环境变量为 `LANGGRAPH_DELTA_MAX_SUPERSTEPS_SINCE_SNAPSHOT`。设置此上限可防止仍有增量通道但已不再写入的线程无限向前遍历祖先检查点。

不使用增量通道的线程没有此字段。JSON 不支持原生元组，写入 JSON 时会保存为两个元素的列表。

## 签名 {#signature}

```python
counters_since_delta_snapshot: dict[str, tuple[int, int]]
```
