---
source: https://reference.langchain.com/python/langgraph.checkpoint/memory
title: memory
kind: module
descriptionZh: 适用于开发和测试的内存检查点保存器，以及它使用的持久化字典。
qualifiedName: langgraph.checkpoint.memory
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/memory/__init__.py
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

适用于开发和测试的内存检查点保存器，以及它使用的持久化字典。

## 属性

- <span id="member-WRITES_IDX_MAP-0"></span>[`WRITES_IDX_MAP`](https://reference.langchain.com/python/langgraph.checkpoint/base/WRITES_IDX_MAP)：`dict`。为特殊写入类型分配负索引，避免与普通写入的列表索引冲突。
- <span id="member-ChannelVersions-1"></span>[`ChannelVersions`](https://reference.langchain.com/python/langgraph.checkpoint/base/ChannelVersions)：`dict[str, str | int | float]`。通道名称到通道版本的映射类型。
- <span id="member-PendingWrite-2"></span>[`PendingWrite`](https://reference.langchain.com/python/langgraph.checkpoint/base/PendingWrite)：`tuple[str, str, Any]`。待提交写入的元组类型，依次包含任务 ID、通道名称和值。
- <span id="member-logger-3"></span>[`logger`](https://reference.langchain.com/python/langgraph.checkpoint/memory/logger)：内存检查点模块使用的日志记录器。
- <span id="member-MemorySaver-4"></span>[`MemorySaver`](https://reference.langchain.com/python/langgraph.checkpoint/memory/MemorySaver)：`InMemorySaver`。`InMemorySaver` 的别名。

## 函数

- <span id="member-get_checkpoint_id-0"></span>[`get_checkpoint_id`](https://reference.langchain.com/python/langgraph.checkpoint/base/get_checkpoint_id)：从运行配置的 `configurable` 中读取检查点 ID。
- <span id="member-get_checkpoint_metadata-1"></span>[`get_checkpoint_metadata`](https://reference.langchain.com/python/langgraph.checkpoint/base/get_checkpoint_metadata)：以向后兼容的方式取得检查点元数据。
- <span id="member-writes_sort_key-2"></span>[`writes_sort_key`](https://reference.langchain.com/python/langgraph.checkpoint/base/writes_sort_key)：生成单个超步内写入的排序键。

## 类

- <span id="member-BaseCheckpointSaver-0"></span>[`BaseCheckpointSaver`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver)：实现图检查点保存器的基类。
- <span id="member-Checkpoint-1"></span>[`Checkpoint`](https://reference.langchain.com/python/langgraph.checkpoint/base/Checkpoint)：图在指定时刻的状态快照。
- <span id="member-CheckpointMetadata-2"></span>[`CheckpointMetadata`](https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointMetadata)：检查点的关联元数据。
- <span id="member-CheckpointTuple-3"></span>[`CheckpointTuple`](https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointTuple)：将检查点及其关联数据封装成命名元组。
- <span id="member-DeltaChannelHistory-4"></span>[`DeltaChannelHistory`](https://reference.langchain.com/python/langgraph.checkpoint/base/DeltaChannelHistory)：`BaseCheckpointSaver.get_delta_channel_history` 为每个通道返回的记录。
- <span id="member-SerializerProtocol-5"></span>[`SerializerProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerProtocol)：定义对象序列化和反序列化所需的带类型接口。
- <span id="member-InMemorySaver-6"></span>[`InMemorySaver`](https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver)：在内存中保存检查点，适用于调试和测试。
- <span id="member-PersistentDict-7"></span>[`PersistentDict`](https://reference.langchain.com/python/langgraph.checkpoint/memory/PersistentDict)：将内容保存在内存中并可写入磁盘的字典，接口设计参考 `shelve` 和 `anydbm`。
