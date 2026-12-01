---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_node
title: add_node
kind: method
descriptionZh: 向 StateGraph 添加节点并配置其执行策略。
qualifiedName: langgraph.graph.state.StateGraph.add_node
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L667
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

向 `StateGraph` 添加一个节点。

## 签名 {#signature}

```python
add_node(
    self,
    node: str | StateNode[NodeInputT, ContextT],
    action: StateNode[NodeInputT, ContextT] | None = None,
    *,
    defer: bool = False,
    metadata: dict[str, Any] | None = None,
    input_schema: type[NodeInputT] | None = None,
    retry_policy: RetryPolicy | Sequence[RetryPolicy] | None = None,
    cache_policy: CachePolicy | None = None,
    error_handler: StateNode[Any, ContextT] | None = None,
    destinations: dict[str, str] | tuple[str, ...] | None = None,
    timeout: float | timedelta | TimeoutPolicy | None = None,
    trace_policy: TracePolicy | None = None,
    kwargs: Unpack[DeprecatedKwargs] = {},
) -> Self
```

## 说明 {#description}

**示例：**

```python
from typing_extensions import TypedDict

from langchain_core.runnables import RunnableConfig
from langgraph.graph import START, StateGraph

class State(TypedDict):
    x: int

def my_node(state: State, config: RunnableConfig) -> State:
    return {"x": state["x"] + 1}

builder = StateGraph(State)
builder.add_node(my_node)  # node name will be 'my_node'
builder.add_edge(START, "my_node")
graph = builder.compile()
graph.invoke({"x": 1})
# {'x': 2}
```

**自定义节点名：**

```python
builder = StateGraph(State)
builder.add_node("my_fair_node", my_node)
builder.add_edge(START, "my_fair_node")
graph = builder.compile()
graph.invoke({"x": 1})
# {'x': 2}
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `node` | `str \| StateNode[NodeInputT, ContextT]` | 是 | 节点执行的函数或可运行对象。如果传入字符串，就用该字符串作为节点名，由 `action` 提供要执行的函数或可运行对象。 |
| `action` | `StateNode[NodeInputT, ContextT] \| None` | 否 | 节点对应的操作。当 `node` 是字符串（节点名）时，作为节点函数或可运行对象（默认值：`None`）。 |
| `defer` | `bool` | 否 | 是否将节点推迟到本次运行即将结束时再执行（默认值：`False`）。 |
| `metadata` | `dict[str, Any] \| None` | 否 | 节点的元数据（默认值：`None`）。 |
| `input_schema` | `type[NodeInputT] \| None` | 否 | 节点的输入结构。传入 `None` 时，默认使用图的状态结构（形参默认值：`None`）。 |
| `retry_policy` | `RetryPolicy \| Sequence[RetryPolicy] \| None` | 否 | 节点的重试策略。如果提供一组策略，则应用第一个匹配的策略（默认值：`None`）。 |
| `cache_policy` | `CachePolicy \| None` | 否 | 节点的缓存策略（默认值：`None`）。 |
| `error_handler` | `StateNode[Any, ContextT] \| None` | 否 | 可选的节点级错误处理函数（默认值：`None`）。 |
| `trace_policy` | `TracePolicy \| None` | 否 | 可选的节点追踪策略。它的 `process_inputs` 函数可以在输入写入追踪记录之前处理数据，例如省略或概括过长的消息历史。传给节点的输入值不会变化，执行结果不受影响（默认值：`None`）。 |
| `destinations` | `dict[str, str] \| tuple[str, ...] \| None` | 否 | 节点可能路由到的目标。适合不声明边、由节点返回 `Command` 来控制跳转的图。如果传入 `dict`，键将用作目标节点名，值将用作边的标签；如果传入 `tuple`，其中的值作为目标节点名。**注意：**此参数只影响图的可视化，不影响执行（默认值：`None`）。 |
| `timeout` | `float \| timedelta \| TimeoutPolicy \| None` | 否 | 节点每次尝试的超时。数值或 `timedelta` 表示固定的实际经过时间上限，不会刷新。用 `TimeoutPolicy` 可以同时设置按实际经过时间计算的 `run_timeout`，以及可由进度信号刷新的 `idle_timeout`。超时会抛出 [`NodeTimeoutError`](https://reference.langchain.com/python/langgraph/errors/NodeTimeoutError)，随后由重试策略（如果有）决定是否重试。仅异步节点支持超时，因为同步节点无法在同一进程内安全取消（默认值：`None`）。 |

## 返回值 {#returns}

`Self`

返回 `StateGraph` 对象本身，便于链式调用。
