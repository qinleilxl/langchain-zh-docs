---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph
title: StateGraph
kind: class
descriptionZh: 构建通过共享状态协作的图，并可为各个状态字段指定归约函数。
qualifiedName: langgraph.graph.state.StateGraph
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L131
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

图中的各节点通过读取和写入同一份状态来交换信息。

节点的签名为 `State -> Partial<State>`。

可以为每个状态键标注一个归约函数（reducer），用来汇总来自多个节点的该键的值。归约函数的签名为 `(Value, Value) -> Value`。

**注意**

`StateGraph` 是构建器，不能直接执行。先调用 `.compile()` 得到可执行的图，才可使用 `invoke()`、`stream()`、`astream()` 和 `ainvoke()` 等方法。详见 [`CompiledStateGraph`](https://reference.langchain.com/python/langgraph/graph/state/CompiledStateGraph)。

## 签名 {#signature}

```python
StateGraph(
    self,
    state_schema: type[StateT],
    context_schema: type[ContextT] | None = None,
    *,
    input_schema: type[InputT] | None = None,
    output_schema: type[OutputT] | None = None,
    kwargs: Unpack[DeprecatedKwargs] = {},
)
```

## 说明 {#description}

**弃用提醒：`config_schema`**
参数 `config_schema` 自 v0.6.0 起弃用，将在 v2.0.0 中移除。请改用 `context_schema` 指定本次运行的上下文结构。

**示例：**

```python
from langchain_core.runnables import RunnableConfig
from typing_extensions import Annotated, TypedDict
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import StateGraph
from langgraph.runtime import Runtime

def reducer(a: list, b: int | None) -> list:
    if b is not None:
        return a + [b]
    return a

class State(TypedDict):
    x: Annotated[list, reducer]

class Context(TypedDict):
    r: float

graph = StateGraph(state_schema=State, context_schema=Context)

def node(state: State, runtime: Runtime[Context]) -> dict:
    r = runtime.context.get("r", 1.0)
    x = state["x"][-1]
    next_value = x * r * (1 - x)
    return {"x": next_value}

graph.add_node("A", node)
graph.set_entry_point("A")
graph.set_finish_point("A")
compiled = graph.compile()

step1 = compiled.invoke({"x": 0.5}, context={"r": 3.0})
# {'x': [0.5, 0.75]}
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `state_schema` | `type[StateT]` | 是 | 定义状态结构的类。 |
| `context_schema` | `type[ContextT] \| None` | 否 | 定义运行时上下文结构的类。用它可以给节点提供 `user_id`、`db_conn` 等不可变的上下文数据（默认值：`None`）。 |
| `input_schema` | `type[InputT] \| None` | 否 | 定义图的输入数据结构的类（默认值：`None`）。 |
| `output_schema` | `type[OutputT] \| None` | 否 | 定义图的输出数据结构的类（默认值：`None`）。 |

## 继承 {#extends}

- `Generic[StateT, ContextT, InputT, OutputT]`

## 构造函数 {#constructors}

```python
__init__(
    self,
    state_schema: type[StateT],
    context_schema: type[ContextT] | None = None,
    *,
    input_schema: type[InputT] | None = None,
    output_schema: type[OutputT] | None = None,
    kwargs: Unpack[DeprecatedKwargs] = {},
) -> None
```

| 名称 | 类型 |
|------|------|
| `state_schema` | `type[StateT]` |
| `context_schema` | `type[ContextT] \| None` |
| `input_schema` | `type[InputT] \| None` |
| `output_schema` | `type[OutputT] \| None` |
| `kwargs` | `Unpack[DeprecatedKwargs]` |


## 属性 {#properties}

- `edges`
- `nodes`
- `branches`
- `channels`
- `managed`
- `schemas`
- `waiting_edges`
- `compiled`
- `state_schema`
- `context_schema`
- `input_schema`
- `output_schema`

## 方法 {#methods}

- [`set_node_defaults()`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/set_node_defaults)
- [`add_node()`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_node)
- [`add_edge()`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_edge)
- [`add_conditional_edges()`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_conditional_edges)
- [`add_sequence()`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_sequence)
- [`set_entry_point()`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/set_entry_point)
- [`set_conditional_entry_point()`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/set_conditional_entry_point)
- [`set_finish_point()`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/set_finish_point)
- [`validate()`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/validate)
- [`compile()`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/compile)
