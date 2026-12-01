---
source: https://reference.langchain.com/python/langgraph.checkpoint
title: langgraph.checkpoint
kind: package
descriptionZh: LangGraph 的检查点接口、序列化协议和内存检查点保存器。
qualifiedName: langgraph.checkpoint
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/README.md
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

检查点保存器会按线程保存图的运行状态。存储接口见 [`langgraph.store`](https://reference.langchain.com/python/langgraph.store)。

<span id="section-description"></span>
<span id="langgraph-checkpoint"></span>

[PyPI 版本记录](https://pypi.org/project/langgraph-checkpoint/#history) · [MIT 许可](https://opensource.org/licenses/MIT) · [下载统计](https://pypistats.org/packages/langgraph-checkpoint) · [LangChain 官方账号](https://x.com/langchain_oss)

如需加快 LangGraph 应用上线，可使用 [LangSmith](https://www.langchain.com/langsmith)。LangSmith 是用于构建、测试和监控大语言模型应用的开发平台。

## 快速安装 {#quick-install}

```bash
uv add langgraph-checkpoint
```

## 这个包有什么用？ {#-what-is-this}

该包定义了 LangGraph 检查点保存器的基础接口。检查点保存器为 LangGraph 提供持久化层：在每个超步保存图状态，从而支持人工介入、跨交互记忆和持久执行等功能。

## 文档 {#-documentation}

完整接口见[检查点 API 参考](https://reference.langchain.com/python/langgraph.checkpoint)。关于持久化和记忆的概念说明，参见 [LangGraph 文档](https://docs.langchain.com/oss/python/langgraph/overview)。

## 关键概念 {#key-concepts}

### 检查点 {#checkpoint}

检查点是图在某一时刻的状态快照。检查点元组包含检查点本身、关联的配置和元数据，以及待提交的写入。

### 线程 {#thread}

同一个线程可保存多次运行的检查点。多租户聊天等应用可以用线程隔离各自的状态。每个线程有一个唯一标识，关联到保存器写入的一系列检查点。使用保存器运行图时，必须指定 `thread_id`，也可以同时指定 `checkpoint_id`。

- `thread_id`：线程标识，必填。
- `checkpoint_id`：线程内某个检查点的标识，可省略。指定后，可以从该线程的中间状态启动一次图运行。

调用图时，把这两个字段放在配置的 `configurable` 部分：

```python
{"configurable": {"thread_id": "1"}}  # valid config
{
    "configurable": {
        "thread_id": "1",
        "checkpoint_id": "0c62ca34-ac19-445d-bbb0-5b4984975b2a",
    }
}  # also valid config
```

### 序列化与反序列化 {#serde}

`langgraph-checkpoint` 定义了序列化和反序列化协议。默认实现是 [`JsonPlusSerializer`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/JsonPlusSerializer)，支持 LangChain 和 LangGraph 的基础类型、日期时间、枚举等多种数据类型。

> **检查点反序列化安全：** 默认接受检查点数据中的任意 Python 类型。新应用应设置环境变量 `LANGGRAPH_STRICT_MSGPACK=true`，或向 `JsonPlusSerializer` 显式传入 `allowed_msgpack_modules` 列表，将反序列化限制在已知安全的类型内。

### 待提交的写入 {#pending-writes}

如果一个超步中的某个节点执行失败，LangGraph 会保存同一超步内其他节点已成功产生的待提交写入。图从该超步恢复执行时，不会重新运行这些已完成的节点。

## 接口 {#interface}

检查点保存器应遵循 [`BaseCheckpointSaver`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver) 接口，并实现以下方法：

- `put`：保存检查点及其配置、元数据。
- `put_writes`：保存关联到检查点的中间写入，也就是待提交的写入。
- `get_tuple`：根据给定配置（`thread_id` 和 `checkpoint_id`）读取检查点元组。
- `list`：列出符合配置和筛选条件的检查点。
- `delete_thread()`：删除某个线程的全部检查点及关联写入。
- `get_next_version()`：为通道生成下一个版本 ID。

如果图通过 `ainvoke`、`astream` 或 `abatch` 异步执行，保存器必须实现 `aput`、`aput_writes`、`aget_tuple` 和 `alist`。如需异步清理线程，还必须实现 `adelete_thread()`。基类中 `get_next_version()` 的默认实现生成从 1 开始的整数序列；自定义版本规则时应重写此方法。

## 用法 {#usage}

```python
from langgraph.checkpoint.memory import InMemorySaver

write_config = {"configurable": {"thread_id": "1", "checkpoint_ns": ""}}
read_config = {"configurable": {"thread_id": "1"}}

checkpointer = InMemorySaver()
checkpoint = {
    "v": 4,
    "ts": "2024-07-31T20:14:19.804150+00:00",
    "id": "1ef4f797-8335-6428-8001-8a1503f9b875",
    "channel_values": {"my_key": "meow", "node": "node"},
    "channel_versions": {"__start__": 2, "my_key": 3, "start:node": 3, "node": 3},
    "versions_seen": {
        "__input__": {},
        "__start__": {"__start__": 1},
        "node": {"start:node": 2},
    },
}

# store checkpoint
checkpointer.put(write_config, checkpoint, {}, {})

# load checkpoint
checkpointer.get(read_config)

# list checkpoints
list(checkpointer.list(read_config))
```

## 发布与版本控制 {#-releases--versioning}

参见[发布政策](https://docs.langchain.com/oss/python/release-policy)和[版本控制政策](https://docs.langchain.com/oss/python/versioning)。

## 参与贡献 {#-contributing}

项目欢迎新功能、基础设施改进和文档修订等各类贡献。具体流程见[贡献指南](https://docs.langchain.com/oss/python/contributing/overview)。

<span id="section-classes"></span>

## 类 {#classes}

- [`UntypedSerializerProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/UntypedSerializerProtocol)：对象序列化和反序列化的旧版协议。
- [`SerializerProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerProtocol)：定义对象序列化和反序列化所需的带类型接口。
- [`SerializerCompat`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerCompat)：为旧版序列化器提供新版带类型接口的兼容包装器。
- [`CipherProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/CipherProtocol)：数据加密与解密协议。
- [`EncryptedSerializer`](https://reference.langchain.com/python/langgraph.checkpoint/serde/encrypted/EncryptedSerializer)：通过加密协议为序列化的数据加密和解密。
- [`JsonPlusSerializer`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/JsonPlusSerializer)：基于 `ormsgpack` 的序列化器，支持可选的回退机制。
- [`InvalidModuleError`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/InvalidModuleError)：反序列化时遇到不在允许列表中的模块所抛出的异常。
- [`SerdeEvent`](https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks/SerdeEvent)：序列化器的允许列表事件。
- [`ChannelProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/ChannelProtocol)：序列化层使用的通道协议。
- [`SendProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/SendProtocol)：序列化层使用的发送对象协议。
- [`CheckpointMetadata`](https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointMetadata)：检查点的关联元数据。
- [`Checkpoint`](https://reference.langchain.com/python/langgraph.checkpoint/base/Checkpoint)：图在指定时刻的状态快照。
- [`CheckpointTuple`](https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointTuple)：包含检查点和关联数据的元组。
- [`DeltaChannelHistory`](https://reference.langchain.com/python/langgraph.checkpoint/base/DeltaChannelHistory)：某个增量通道的历史记录；接口仍处于测试阶段。
- [`BaseCheckpointSaver`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver)：实现图检查点保存器的基类。
- [`EmptyChannelError`](https://reference.langchain.com/python/langgraph.checkpoint/base/EmptyChannelError)：尝试读取从未更新过的通道所抛出的异常。
- [`UUID`](https://reference.langchain.com/python/langgraph.checkpoint/base/id/UUID)：用于实现 UUIDv6 等格式的 UUID 类型。
- [`InMemorySaver`](https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver)：在内存中保存检查点，适用于调试和测试。
- [`PersistentDict`](https://reference.langchain.com/python/langgraph.checkpoint/memory/PersistentDict)：与 `shelve`、`anydbm` 接口兼容的持久化字典。

<span id="section-functions"></span>

## 函数 {#functions}

- [`maybe_add_typed_methods`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/maybe_add_typed_methods)：为旧版序列化器补上带类型接口，保持向后兼容。
- [`register_serde_event_listener`](https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks/register_serde_event_listener)：注册序列化允许列表事件的监听器。
- [`emit_serde_event`](https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks/emit_serde_event)：向所有监听器发送事件；单个监听器的失败会单独记录，不影响其他监听器。
- [`copy_checkpoint`](https://reference.langchain.com/python/langgraph.checkpoint/base/copy_checkpoint)：复制检查点的结构与相关映射。
- [`writes_sort_key`](https://reference.langchain.com/python/langgraph.checkpoint/base/writes_sort_key)：为单个超步的写入生成排序键，使增量重放顺序与实际执行一致。
- [`get_checkpoint_id`](https://reference.langchain.com/python/langgraph.checkpoint/base/get_checkpoint_id)：从运行配置中读取检查点 ID。
- [`get_checkpoint_metadata`](https://reference.langchain.com/python/langgraph.checkpoint/base/get_checkpoint_metadata)：以向后兼容的方式汇总检查点元数据。
- [`get_serializable_checkpoint_metadata`](https://reference.langchain.com/python/langgraph.checkpoint/base/get_serializable_checkpoint_metadata)：提取可序列化的检查点元数据。
- [`empty_checkpoint`](https://reference.langchain.com/python/langgraph.checkpoint/base/empty_checkpoint)：创建一个初始检查点。
- [`create_checkpoint`](https://reference.langchain.com/python/langgraph.checkpoint/base/create_checkpoint)：根据现有通道生成检查点。
- [`uuid6`](https://reference.langchain.com/python/langgraph.checkpoint/base/id/uuid6)：生成重排时间字段、适合数据库局部性优化的 UUIDv6。

<span id="section-modules"></span>

## 模块 {#modules}

- [`langgraph.checkpoint`](https://reference.langchain.com/python/langgraph.checkpoint)
- [`langgraph.checkpoint.serde`](https://reference.langchain.com/python/langgraph.checkpoint/serde)
- [`langgraph.checkpoint.serde.base`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base)
- [`langgraph.checkpoint.serde.encrypted`](https://reference.langchain.com/python/langgraph.checkpoint/serde/encrypted)
- [`langgraph.checkpoint.serde.jsonplus`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus)
- [`langgraph.checkpoint.serde.event_hooks`](https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks)
- [`langgraph.checkpoint.serde.types`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types)
- [`langgraph.checkpoint.base`](https://reference.langchain.com/python/langgraph.checkpoint/base)
- [`langgraph.checkpoint.base.id`](https://reference.langchain.com/python/langgraph.checkpoint/base/id)
- [`langgraph.checkpoint.memory`](https://reference.langchain.com/python/langgraph.checkpoint/memory)
