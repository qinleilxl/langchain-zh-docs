---
source: https://reference.langchain.com/python/langgraph.store
title: langgraph.store
kind: package
descriptionZh: LangGraph 的键值存储接口、批处理操作和内存存储。
qualifiedName: langgraph.store
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/README.md
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

该命名空间由 `langgraph-checkpoint` Python 包提供。存储可按命名空间跨线程共享数据；图运行状态的持久化则由 [`langgraph.checkpoint`](https://reference.langchain.com/python/langgraph.checkpoint) 管理。以下安装和检查点说明来自同一发行包。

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

- [`NotProvided`](https://reference.langchain.com/python/langgraph.store/base/NotProvided)：表示某个值未提供的单例哨兵类型。
- [`Item`](https://reference.langchain.com/python/langgraph.store/base/Item)：包含元数据的存储条目。
- [`SearchItem`](https://reference.langchain.com/python/langgraph.store/base/SearchItem)：带附加搜索信息的存储条目。
- [`GetOp`](https://reference.langchain.com/python/langgraph.store/base/GetOp)：按命名空间和键读取指定条目。
- [`SearchOp`](https://reference.langchain.com/python/langgraph.store/base/SearchOp)：在指定命名空间前缀下筛选或搜索条目。
- [`MatchCondition`](https://reference.langchain.com/python/langgraph.store/base/MatchCondition)：按命名空间前缀或后缀匹配，可用通配符。
- [`ListNamespacesOp`](https://reference.langchain.com/python/langgraph.store/base/ListNamespacesOp)：列出并筛选命名空间。
- [`PutOp`](https://reference.langchain.com/python/langgraph.store/base/PutOp)：新增、更新或删除存储条目。
- [`InvalidNamespaceError`](https://reference.langchain.com/python/langgraph.store/base/InvalidNamespaceError)：命名空间不符合要求时抛出的异常。
- [`TTLConfig`](https://reference.langchain.com/python/langgraph.store/base/TTLConfig)：配置存储条目的生存时间（TTL）。
- [`IndexConfig`](https://reference.langchain.com/python/langgraph.store/base/IndexConfig)：配置存储条目的语义搜索索引。
- [`BaseStore`](https://reference.langchain.com/python/langgraph.store/base/BaseStore)：持久化键值存储的抽象基类，可用于跨线程共享记忆。
- [`AsyncBatchedBaseStore`](https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore)：在后台任务中合并处理操作。
- [`EmbeddingsLambda`](https://reference.langchain.com/python/langgraph.store/base/embed/EmbeddingsLambda)：把嵌入函数包装成 LangChain 的 `Embeddings` 接口。
- [`InMemoryStore`](https://reference.langchain.com/python/langgraph.store/memory/InMemoryStore)：基于内存字典的存储，支持可选的向量搜索。

<span id="section-functions"></span>

## 函数 {#functions}

- [`validate_op_namespace`](https://reference.langchain.com/python/langgraph.store/base/validate_op_namespace)：执行操作前验证其中的命名空间各段。
- [`ensure_embeddings`](https://reference.langchain.com/python/langgraph.store/base/embed/ensure_embeddings)：把嵌入实现转换为 LangChain 的 `Embeddings` 接口。
- [`get_text_at_path`](https://reference.langchain.com/python/langgraph.store/base/embed/get_text_at_path)：按路径表达式或已拆分的路径提取对象中的文本。
- [`tokenize_path`](https://reference.langchain.com/python/langgraph.store/base/embed/tokenize_path)：把路径拆分成各个组成部分。

<span id="section-modules"></span>

## 模块 {#modules}

- [`langgraph.store`](https://reference.langchain.com/python/langgraph.store)
- [`langgraph.store.base`](https://reference.langchain.com/python/langgraph.store/base)
- [`langgraph.store.base.batch`](https://reference.langchain.com/python/langgraph.store/base/batch)
- [`langgraph.store.base.embed`](https://reference.langchain.com/python/langgraph.store/base/embed)
- [`langgraph.store.memory`](https://reference.langchain.com/python/langgraph.store/memory)

<span id="section-types"></span>

## 类型别名 {#types}

- [`Op`](https://reference.langchain.com/python/langgraph.store/base/Op)：存储操作的联合类型。
- [`Result`](https://reference.langchain.com/python/langgraph.store/base/Result)：批处理操作结果的联合类型。
