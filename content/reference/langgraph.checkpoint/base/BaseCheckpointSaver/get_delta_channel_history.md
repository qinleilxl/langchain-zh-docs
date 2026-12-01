---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/get_delta_channel_history
title: get_delta_channel_history
kind: method
descriptionZh: 沿检查点的父链读取每个通道的写入和起始值。
qualifiedName: langgraph.checkpoint.base.BaseCheckpointSaver.get_delta_channel_history
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L607
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

沿检查点的父链读取每个通道的写入和起始值。

> **测试版：** 此方法支持 `DeltaChannel`。签名、返回结构（`DeltaChannelHistory`）和对 `_DeltaSnapshot` 的处理仍可能变化。默认实现按公开的 `BaseCheckpointSaver` 契约工作，自行重写时需要承担兼容性风险。

从 `config` 指定的检查点出发，沿 `parent_config` 查找祖先，收集各通道的 `pending_writes`。某通道找到最近一个包含 `channel_values[ch]` 的祖先时，就结束该通道的查找，并用这个值作为 `seed`。到链根也没有找到值时，返回记录不包含 `seed`，调用方视为从空状态开始。

此方法沿父链遍历，而不用 `list(before=...)`。因此在有分支的线程中，只纳入目标检查点真正经过的祖先。默认实现对所有通道只遍历一次 `get_tuple()` 和 `parent_config`。可以直接访问存储的保存器（如 `InMemorySaver`、`PostgresSaver`）会为性能重写此方法，但仍遵循同一个返回契约。

`PendingWrite` 不包含 `task_path`。默认实现按 `get_tuple()` 返回的 `pending_writes` 顺序来重放写入，所以 `get_tuple()` 必须按 `writes_sort_key` 排序。

## 签名 {#signature}

```python
get_delta_channel_history(
    self, *, config: RunnableConfig, channels: Sequence[str]
) -> Mapping[str, DeltaChannelHistory]
```

## 参数 {#parameters}

- <span id="config"></span>`config`（`RunnableConfig`）：标识要读取的检查点的运行配置。
- <span id="channels"></span>`channels`（`Sequence[str]`）：要收集历史的通道名称。传入空序列时返回空映射。

## 返回值 {#returns}

`Mapping[str, DeltaChannelHistory]`：返回通道名到 `DeltaChannelHistory` 的映射。
