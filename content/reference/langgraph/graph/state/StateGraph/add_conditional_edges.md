---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_conditional_edges
title: add_conditional_edges
kind: method
descriptionZh: 为起始节点添加由路由函数决定目标的条件边。
qualifiedName: langgraph.graph.state.StateGraph.add_conditional_edges
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L982
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

添加一条条件边，使起始节点可以转到任意数量的目标节点。

## 签名 {#signature}

```python
add_conditional_edges(
    self,
    source: str,
    path: Callable[..., Hashable | Sequence[Hashable]] | Callable[..., Awaitable[Hashable | Sequence[Hashable]]] | Runnable[Any, Hashable | Sequence[Hashable]],
    path_map: dict[Hashable, str] | list[str] | None = None,
) -> Self
```

## 说明 {#description}

**注意**
如果没有为 `path` 函数的返回值标注类型（例如 `-> Literal["foo", "__end__"]:`），也没有提供 `path_map`，图在可视化时就会假设这条边可能转到任意节点。

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `source` | `str` | 是 | 起始节点。退出此节点时执行条件边的路由逻辑。 |
| `path` | `Callable[..., Hashable \| Sequence[Hashable]] \| Callable[..., Awaitable[Hashable \| Sequence[Hashable]]] \| Runnable[Any, Hashable \| Sequence[Hashable]]` | 是 | 决定接下来执行一个或多个节点的可调用对象。如果未指定 `path_map`，它应返回节点名；如果返回 `'END'`，图停止执行。 |
| `path_map` | `dict[Hashable, str] \| list[str] \| None` | 否 | 可选：将路径值映射为节点名。省略时，`path` 直接返回节点名（默认值：`None`）。 |

## 返回值 {#returns}

`Self`

返回图对象本身，便于链式调用。
