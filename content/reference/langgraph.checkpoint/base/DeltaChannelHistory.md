---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/DeltaChannelHistory
title: DeltaChannelHistory
kind: class
descriptionZh: BaseCheckpointSaver.get_delta_channel_history 为每个通道返回的记录。
qualifiedName: langgraph.checkpoint.base.DeltaChannelHistory
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L150
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

`BaseCheckpointSaver.get_delta_channel_history` 为每个通道返回的记录。

> **测试版：** 此接口支持 `DeltaChannel`。字段名称和语义均可能变化。

这份存储层记录描述某个通道在目标检查点的祖先链中产生的增量。

- `writes`：路径上从旧到新排列的 `PendingWrite` 元组。此字段始终存在，可为空，只包含对应通道的写入。目标检查点自身的写入留给下一超步，不计入结果。

  单个检查点中的写入按 `writes_sort_key` 的 `(task_path, task_id, idx)` 顺序排列，与实际执行超步时应用任务写入的顺序一致。`task_id` 是任务路径的哈希值；只按它排序会改变并行任务写入同一通道的顺序，而归约器的结果可能与顺序有关。没有 `task_path` 的记录排在最前面，并按 `task_id` 排序，例如图输入、`update_state`、`Command` 更新，以及增加此列之前写入的数据。
- `seed`：最近一个包含 `channel_values[ch]` 的祖先检查点所保存的值。如果一直遍历到根也没有找到保存值，此键缺失，调用方从空状态开始。设置快照频率的增量通道通常使用 `_DeltaSnapshot`；从旧版非增量通道迁移的线程也可能提供普通值。

## 签名 {#signature}

```python
class DeltaChannelHistory(TypedDict):
    writes: list[PendingWrite]
    seed: NotRequired[Any]
```

## 字段 {#properties}

- [`writes`](https://reference.langchain.com/python/langgraph.checkpoint/base/DeltaChannelHistory/writes)：`list[PendingWrite]`。已按顺序筛选出的对应通道写入。
- [`seed`](https://reference.langchain.com/python/langgraph.checkpoint/base/DeltaChannelHistory/seed)：`NotRequired[Any]`。最近一个保存了此通道值的祖先检查点中的值。
