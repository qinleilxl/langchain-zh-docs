---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/compile
title: compile
kind: method
descriptionZh: 将 StateGraph 构建器编译为可执行的 CompiledStateGraph。
qualifiedName: langgraph.graph.state.StateGraph.compile
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L1177
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

**启用检查点保存器时的调用示例**
```python
config = {"configurable": {"thread_id": "my-thread"}}
graph.invoke(inputs, config)
```


将 `StateGraph` 编译成 `CompiledStateGraph` 对象。

编译后的图实现 `Runnable` 接口，支持直接调用、流式返回、批处理和异步运行。

## 签名 {#signature}

```python
compile(
    self,
    checkpointer: Checkpointer = None,
    *,
    cache: BaseCache | None = None,
    store: BaseStore | None = None,
    interrupt_before: All | list[str] | None = None,
    interrupt_after: All | list[str] | None = None,
    debug: bool = False,
    name: str | None = None,
    transformers: Sequence[Callable[[tuple[str, ...]], Any]] | None = None,
) -> CompiledStateGraph[StateT, ContextT, InputT, OutputT]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `checkpointer` | `Checkpointer` | 否 | 检查点保存器或开关。启用后，`Checkpointer` 会为图提供保留完整版本的“短期记忆”，可从任意位置暂停、恢复或重放。为 `None` 时，如果该图用作子图，可能会继承父图的检查点保存器。为 `False` 时，不会使用或继承任何检查点保存器。**重要：**启用检查点后，调用图时应在配置中传入 `thread_id`，示例见下方。系统用它作为存取检查点的键；各次运行需要相互独立时，请使用不同的 ID。如果要在多次调用之间累积状态（例如保存会话记忆），请复用同一 ID（默认值：`None`）。 |
| `interrupt_before` | `All \| list[str] \| None` | 否 | 可选：在执行哪些节点之前中断（默认值：`None`）。 |
| `interrupt_after` | `All \| list[str] \| None` | 否 | 可选：在执行哪些节点之后中断（默认值：`None`）。 |
| `debug` | `bool` | 否 | 是否开启调试模式（默认值：`False`）。 |
| `name` | `str \| None` | 否 | 编译后的图名称（默认值：`None`）。 |
| `transformers` | `Sequence[Callable[[tuple[str, ...]], Any]] \| None` | 否 | 可选的 `StreamTransformer` 类或已配置工厂的序列。每次调用 `stream_events(version="v3")` 或 `astream_events(version="v3")` 都会为该次运行创建实例，并将其传递到子图作用域。自定义工厂应遵循标准的 `StreamTransformer` 构造约定，把 `scope` 作为第一个参数。这些转换器会排在内置的流转换器之后（默认值：`None`）。 |

## 返回值 {#returns}

`CompiledStateGraph[StateT, ContextT, InputT, OutputT]`

编译后的 `StateGraph`。
