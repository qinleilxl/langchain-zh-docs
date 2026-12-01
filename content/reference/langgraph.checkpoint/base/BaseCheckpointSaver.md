---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver
title: BaseCheckpointSaver
kind: class
descriptionZh: 用于实现图检查点保存器的基类。
qualifiedName: langgraph.checkpoint.base.BaseCheckpointSaver
version: 4.3.2
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L199
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
---

创建图检查点保存器的基类。

检查点保存器让 LangGraph 智能体可以在一次交互中或跨多次交互持久保存状态。

配置检查点保存器后，调用图时应在配置中传入 `thread_id`：

```python
config = {"configurable": {"thread_id": "my-thread"}}
graph.invoke(inputs, config)
```

`thread_id` 是存取检查点所用的主键。没有这个键，检查点保存器就无法保存状态、从中断恢复，或支持时间旅行调试。

如何选择 `thread_id` 取决于应用场景：

- **单次工作流**：各次执行相互独立时，每次运行使用唯一标识，例如 uuid4。
- **对话记忆**：多次调用使用同一个 `thread_id`，在同一场对话中累积状态，例如聊天历史。

## 签名 {#signature}

```python
BaseCheckpointSaver(
    self,
    *,
    serde: SerializerProtocol | None = None,
)
```

## 说明 {#description}

**注意：**

实现自定义检查点保存器时，考虑同时提供异步版本，以免阻塞主线程。

## 继承 {#extends}

- `Generic[V]`

## 构造函数 {#constructors}

```python
__init__(
    self,
    *,
    serde: SerializerProtocol | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `serde` | `SerializerProtocol \| None` |


## 属性 {#properties}

- `serde`
- `config_specs`

## 方法 {#methods}

- [`get()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/get)
- [`get_tuple()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/get_tuple)
- [`list()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/list)
- [`put()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/put)
- [`put_writes()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/put_writes)
- [`delete_thread()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/delete_thread)
- [`delete_for_runs()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/delete_for_runs)
- [`copy_thread()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/copy_thread)
- [`prune()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/prune)
- [`aget()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/aget)
- [`aget_tuple()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/aget_tuple)
- [`alist()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/alist)
- [`aput()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/aput)
- [`aput_writes()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/aput_writes)
- [`adelete_thread()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/adelete_thread)
- [`adelete_for_runs()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/adelete_for_runs)
- [`acopy_thread()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/acopy_thread)
- [`aprune()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/aprune)
- [`get_delta_channel_history()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/get_delta_channel_history)
- [`aget_delta_channel_history()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/aget_delta_channel_history)
- [`get_next_version()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/get_next_version)
- [`with_allowlist()`](https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/with_allowlist)
