---
source: https://reference.langchain.com/python/langgraph.checkpoint/base
title: base
kind: module
descriptionZh: 检查点保存器的基础接口、检查点数据类型和通用辅助函数。
qualifiedName: langgraph.checkpoint.base
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

检查点保存器的基础接口、检查点数据类型和通用辅助函数。

## 属性

- <span id="member-ERROR-0"></span>[`ERROR`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/ERROR)：`str`。错误事件的内部通道名。
- <span id="member-INTERRUPT-1"></span>[`INTERRUPT`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/INTERRUPT)：`str`。中断事件的内部通道名。
- <span id="member-RESUME-2"></span>[`RESUME`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/RESUME)：`str`。恢复事件的内部通道名。
- <span id="member-SCHEDULED-3"></span>[`SCHEDULED`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/SCHEDULED)：`str`。已调度任务事件的内部通道名。
- <span id="member-V-4"></span>[`V`](https://reference.langchain.com/python/langgraph.checkpoint/base/V)：检查点通道版本的泛型变量，仅接受 `int`、`float` 或 `str`。
- <span id="member-PendingWrite-5"></span>[`PendingWrite`](https://reference.langchain.com/python/langgraph.checkpoint/base/PendingWrite)：`tuple[str, str, Any]`。待提交写入的元组类型，依次包含任务 ID、通道名称和值。
- <span id="member-logger-6"></span>[`logger`](https://reference.langchain.com/python/langgraph.checkpoint/base/logger)：检查点基础模块使用的日志记录器。
- <span id="member-ChannelVersions-7"></span>[`ChannelVersions`](https://reference.langchain.com/python/langgraph.checkpoint/base/ChannelVersions)：`dict[str, str | int | float]`。通道名称到通道版本的映射类型。
- <span id="member-WRITES_IDX_MAP-8"></span>[`WRITES_IDX_MAP`](https://reference.langchain.com/python/langgraph.checkpoint/base/WRITES_IDX_MAP)：`dict`。为特殊写入类型分配负索引，避免与普通写入的列表索引冲突。
- <span id="member-EXCLUDED_METADATA_KEYS-9"></span>[`EXCLUDED_METADATA_KEYS`](https://reference.langchain.com/python/langgraph.checkpoint/base/EXCLUDED_METADATA_KEYS)：`set`。从配置合并元数据时跳过的内部键。
- <span id="member-LATEST_VERSION-10"></span>[`LATEST_VERSION`](https://reference.langchain.com/python/langgraph.checkpoint/base/LATEST_VERSION)：`int`。旧版检查点辅助函数所写入的格式版本。

## 函数

- <span id="member-uuid6-0"></span>[`uuid6`](https://reference.langchain.com/python/langgraph.checkpoint/base/id/uuid6)：生成 UUIDv6。
- <span id="member-maybe_add_typed_methods-1"></span>[`maybe_add_typed_methods`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/maybe_add_typed_methods)：为旧版序列化器补上带类型接口，保持向后兼容。
- <span id="member-copy_checkpoint-2"></span>[`copy_checkpoint`](https://reference.langchain.com/python/langgraph.checkpoint/base/copy_checkpoint)：复制检查点。
- <span id="member-writes_sort_key-3"></span>[`writes_sort_key`](https://reference.langchain.com/python/langgraph.checkpoint/base/writes_sort_key)：生成单个超步内写入的排序键。
- <span id="member-get_checkpoint_id-4"></span>[`get_checkpoint_id`](https://reference.langchain.com/python/langgraph.checkpoint/base/get_checkpoint_id)：从运行配置的 `configurable` 中读取检查点 ID。
- <span id="member-get_checkpoint_metadata-5"></span>[`get_checkpoint_metadata`](https://reference.langchain.com/python/langgraph.checkpoint/base/get_checkpoint_metadata)：以向后兼容的方式取得检查点元数据。
- <span id="member-get_serializable_checkpoint_metadata-6"></span>[`get_serializable_checkpoint_metadata`](https://reference.langchain.com/python/langgraph.checkpoint/base/get_serializable_checkpoint_metadata)：以向后兼容的方式提取可序列化的检查点元数据。
- <span id="member-empty_checkpoint-7"></span>[`empty_checkpoint`](https://reference.langchain.com/python/langgraph.checkpoint/base/empty_checkpoint)：为旧版 LangGraph 创建一个初始检查点。
- <span id="member-create_checkpoint-8"></span>[`create_checkpoint`](https://reference.langchain.com/python/langgraph.checkpoint/base/create_checkpoint)：根据给定通道生成检查点。

## 类

- <span id="member-SerializerProtocol-0"></span>[`SerializerProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerProtocol)：定义对象序列化和反序列化所需的带类型接口。
- <span id="member-EncryptedSerializer-1"></span>[`EncryptedSerializer`](https://reference.langchain.com/python/langgraph.checkpoint/serde/encrypted/EncryptedSerializer)：通过加密协议为序列化的数据加密和解密。
- <span id="member-JsonPlusSerializer-2"></span>[`JsonPlusSerializer`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/JsonPlusSerializer)：基于 `ormsgpack` 的序列化器，支持可选的回退机制。
- <span id="member-ChannelProtocol-3"></span>[`ChannelProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/ChannelProtocol)：序列化层使用的通道协议。
- <span id="member-CheckpointMetadata-4"></span>[`CheckpointMetadata`](https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointMetadata)：检查点的关联元数据。
- <span id="member-Checkpoint-5"></span>[`Checkpoint`](https://reference.langchain.com/python/langgraph.checkpoint/base/Checkpoint)：图在指定时刻的状态快照。
- <span id="member-CheckpointTuple-6"></span>[`CheckpointTuple`](https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointTuple)：将检查点及其关联数据封装成命名元组。
- <span id="member-DeltaChannelHistory-7"></span>[`DeltaChannelHistory`](https://reference.langchain.com/python/langgraph.checkpoint/base/DeltaChannelHistory)：`BaseCheckpointSaver.get_delta_channel_history` 为每个通道返回的记录。
- <span id="member-BaseCheckpointSaver-8"></span>[`BaseCheckpointSaver`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver)：实现图检查点保存器的基类。
- <span id="member-EmptyChannelError-9"></span>[`EmptyChannelError`](https://reference.langchain.com/python/langgraph.checkpoint/base/EmptyChannelError)：尝试读取从未更新过的通道时抛出的异常。

## 子模块

- <span id="member-id-0"></span>[`id`](https://reference.langchain.com/python/langgraph.checkpoint/base/id)：用于生成 UUIDv6 的辅助模块。该实现[改编自 uuid6-python](https://github.com/oittaa/uuid6-python/blob/main/src/uuid6/__init__.py#L95)，随本包提供，以免安装独立的 `uuid6` 包时遇到问题。
