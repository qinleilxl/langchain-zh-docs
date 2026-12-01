---
source: https://reference.langchain.com/python/langgraph/checkpoints
title: 检查点
kind: module
descriptionZh: 了解检查点、线程、序列化和自定义保存器，浏览相关 API。
version: 1.2.22
sourceDate: 2026-11-14
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

<span id="section-overview"></span>

检查点让 LangGraph 智能体能在一次交互内或跨多次交互持久保存状态。每个检查点记录某一时刻的图状态，由一个唯一且单调递增的 ID 标识。

> **进一步阅读：** 关于持久化的概念与教程，参见[持久化文档](https://langchain-ai.github.io/langgraph/concepts/persistence/)。

## 核心概念 {#core-concepts}

| 概念 | 说明 |
| --- | --- |
| **检查点（Checkpoint）** | 某一时刻图状态的快照，包括通道的值、通道的版本，以及为各个节点记录的版本信息。 |
| **线程（Thread）** | 一组由唯一 `thread_id` 标识的检查点。可以用 `checkpoint_id` 进一步定位到某个检查点。 |
| **序列化协议（Serde）** | 对检查点数据进行编码和解码的协议，默认使用 `JsonPlusSerializer`。 |
| **待提交的写入（Pending writes）** | 其他节点失败时仍会保留已成功节点写入的数据。恢复时无需重新执行已经完成的工作。 |

## 检查点保存器 {#checkpoint-savers}

LangGraph 提供多种检查点保存器实现：

| 保存器 | Python 包 | 支持异步 | 用途 |
| --- | --- | --- | --- |
| `InMemorySaver` | `langgraph-checkpoint` | 是 | 仅限调试和测试 |
| `SqliteSaver` | `langgraph-checkpoint-sqlite` | 否 | 轻量演示和小型项目 |
| `AsyncSqliteSaver` | `langgraph-checkpoint-sqlite` | 是 | 异步 SQLite，不建议用于生产 |
| `PostgresSaver` | `langgraph-checkpoint-postgres` | 否 | 需要完整检查点历史的生产工作负载 |
| `AsyncPostgresSaver` | `langgraph-checkpoint-postgres` | 是 | 需要完整检查点历史的异步生产工作负载 |

## 快速示例 {#quick-examples}

### 内存保存器（测试） {#in-memory-testing}

[`MemorySaver`](https://reference.langchain.com/python/langgraph.checkpoint/memory/MemorySaver) 是 [`InMemorySaver`](https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver) 的别名。

```python
from langgraph.checkpoint.memory import MemorySaver

checkpointer = MemorySaver()
graph = builder.compile(checkpointer=checkpointer)
```

### PostgreSQL（生产） {#postgresql-production}

```python
from langgraph.checkpoint.postgres import PostgresSaver

with PostgresSaver.from_conn_string("postgresql://user:pass@localhost/db") as checkpointer:
    checkpointer.setup()
    graph = builder.compile(checkpointer=checkpointer)
```

### 异步 PostgreSQL {#async-postgresql}

```python
from langgraph.checkpoint.postgres.aio import AsyncPostgresSaver

async with AsyncPostgresSaver.from_conn_string("postgresql://user:pass@localhost/db") as checkpointer:
    await checkpointer.setup()
    graph = builder.compile(checkpointer=checkpointer)
```

## 序列化 {#serialization}

所有检查点保存器都使用序列化协议对检查点数据进行编码和解码。默认的 `JsonPlusSerializer` 使用 `ormsgpack`，必要时回退到扩展 JSON 格式，以处理 LangChain 或 LangGraph 的数据类型、日期时间、枚举等。

对于敏感数据，可以用 `EncryptedSerializer` 包装任意序列化器，为静态存储的检查点内容加密：

```python
from langgraph.checkpoint.serde.encrypted import EncryptedSerializer
from langgraph.checkpoint.postgres import PostgresSaver

encrypted_serde = EncryptedSerializer.from_pycryptodome_aes(encryption_key)
checkpointer = PostgresSaver(conn, serde=encrypted_serde)
```

## 自定义检查点保存器 {#custom-checkpoint-savers}

继承 `BaseCheckpointSaver` 并实现以下方法：

- `get_tuple`：读取指定检查点。
- `list`：列出检查点，可选筛选条件。
- `put`：保存一个检查点。
- `put_writes`：保存待提交的写入。
- `delete_thread`：删除某个线程的所有检查点。

需要异步使用时，实现相应的异步方法：`aget_tuple`、`alist`、`aput`、`aput_writes`、`adelete_thread`。

## API 参考 {#api-reference}

完整的类型和函数目录见 [`langgraph.checkpoint`](https://reference.langchain.com/python/langgraph.checkpoint)。下方保留官方主题页展示的条目。

<span id="section-classes"></span>

## 类 {#classes}

- [`CheckpointMetadata`](https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointMetadata)：检查点的关联元数据。
- [`BaseCheckpointSaver`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver)：实现图检查点保存器的基类。
- [`SerializerProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerProtocol)：定义对象序列化和反序列化所需的带类型接口。
- [`CipherProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/CipherProtocol)：数据加密与解密协议。
- [`JsonPlusSerializer`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/JsonPlusSerializer)：基于 `ormsgpack` 的序列化器，支持可选的回退机制。
- [`EncryptedSerializer`](https://reference.langchain.com/python/langgraph.checkpoint/serde/encrypted/EncryptedSerializer)：通过加密协议为序列化的数据加密和解密。
- [`InMemorySaver`](https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver)：在内存中保存检查点，适用于调试和测试。
- [`PersistentDict`](https://reference.langchain.com/python/langgraph.checkpoint/memory/PersistentDict)：与 `shelve`、`anydbm` 接口兼容的持久化字典。
- [`SqliteSaver`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/SqliteSaver)：将检查点保存在 SQLite 数据库。
- [`AsyncSqliteSaver`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/aio/AsyncSqliteSaver)：使用 SQLite 异步保存和读取检查点。
- [`PostgresSaver`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/PostgresSaver)：将检查点保存在 PostgreSQL 数据库。
- [`AsyncPostgresSaver`](https://reference.langchain.com/python/langgraph.checkpoint.postgres/aio/AsyncPostgresSaver)：使用 PostgreSQL 异步保存和读取检查点。

<span id="section-functions"></span>

## 函数 {#functions}

- [`create_checkpoint`](https://reference.langchain.com/python/langgraph/pregel/_checkpoint/create_checkpoint)：用上一检查点与当前通道状态构建新检查点。

<span id="section-modules"></span>

## 模块 {#modules}

- [`langgraph.checkpoint.sqlite.utils`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/utils)
- [`langgraph.checkpoint.sqlite.aio`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/aio)

<span id="section-constants"></span>

## 常量和别名 {#constants}

- [`Checkpoint`](https://reference.langchain.com/python/langgraph/channels/base/Checkpoint)：图在指定时刻的状态快照。
- [`logger`](https://reference.langchain.com/python/langgraph.checkpoint/memory/logger)
- [`MemorySaver`](https://reference.langchain.com/python/langgraph.checkpoint/memory/MemorySaver)：`InMemorySaver` 的别名。
- [`T`](https://reference.langchain.com/python/langgraph.checkpoint.sqlite/aio/T)

<span id="types"></span>
