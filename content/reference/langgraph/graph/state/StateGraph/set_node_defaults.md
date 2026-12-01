---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/set_node_defaults
title: set_node_defaults
kind: method
descriptionZh: 为图中的节点配置默认重试、缓存、超时和错误处理策略。
qualifiedName: langgraph.graph.state.StateGraph.set_node_defaults
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L272
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

设置本图中每个节点的默认策略。

通过 `add_node` 为单个节点设置的值始终优先于这些默认值。默认值在调用 `compile()` 时生效，**不会**传给子图。

默认的 `retry_policy` 和 `timeout` 适用于**所有**节点，包括错误处理节点。默认的 `cache_policy` 和 `error_handler` 只适用于普通节点，因为缓存错误处理节点的结果并不安全，而且错误处理器不能捕获自身的错误。

## 签名 {#signature}

```python
set_node_defaults(
    self,
    *,
    retry_policy: RetryPolicy | Sequence[RetryPolicy] | None = None,
    cache_policy: CachePolicy | None = None,
    error_handler: StateNode[Any, ContextT] | None = None,
    timeout: float | timedelta | TimeoutPolicy | None = None,
) -> Self
```

## 说明 {#description}

**示例：**

```python
graph = (
    StateGraph(State)
    .set_node_defaults(
        retry_policy=RetryPolicy(max_attempts=3),
        error_handler=my_fallback_handler,
    )
    .add_node("a", node_a)
    .add_node("b", node_b, retry_policy=custom_retry)  # overrides default
    .add_edge(START, "a")
    .compile()
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `retry_policy` | `RetryPolicy \| Sequence[RetryPolicy] \| None` | 否 | 节点未通过 `add_node(..., retry_policy=...)` 单独设置时的默认重试策略。也适用于错误处理节点（默认值：`None`）。 |
| `cache_policy` | `CachePolicy \| None` | 否 | 节点未通过 `add_node(..., cache_policy=...)` 单独设置时的默认缓存策略。**不**适用于错误处理节点（默认值：`None`）。 |
| `error_handler` | `StateNode[Any, ContextT] \| None` | 否 | 普通节点抛出异常、且未通过 `add_node` 设置自己的 `error_handler` 时，调用此默认处理器。错误处理节点自身抛出异常时**不会**调用默认处理器：该错误会使本次运行失败（默认值：`None`）。 |
| `timeout` | `float \| timedelta \| TimeoutPolicy \| None` | 否 | 节点未通过 `add_node(..., timeout=...)` 单独设置时的默认超时策略。也适用于错误处理节点。接受 `TimeoutPolicy`、以秒为单位的 `float` 或 `timedelta`（默认值：`None`）。 |

## 返回值 {#returns}

`Self`

返回构建器本身，以便链式调用。
