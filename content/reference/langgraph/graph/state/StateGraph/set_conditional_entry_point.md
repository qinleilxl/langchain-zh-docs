---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/set_conditional_entry_point
title: set_conditional_entry_point
kind: method
descriptionZh: 根据路由函数决定图从哪些节点开始执行。
qualifiedName: langgraph.graph.state.StateGraph.set_conditional_entry_point
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L1092
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

为图设置条件入口。等同于调用 `add_conditional_edges(START, path, path_map)`。

## 签名 {#signature}

```python
set_conditional_entry_point(
    self,
    path: Callable[..., Hashable | Sequence[Hashable]]
    | Callable[..., Awaitable[Hashable | Sequence[Hashable]]]
    | Runnable[Any, Hashable | Sequence[Hashable]],
    path_map: dict[Hashable, str] | list[str] | None = None,
) -> Self
```

## 参数 {#parameters}

- <span id="path"></span>`path`（`Callable[..., Hashable | Sequence[Hashable]] | Callable[..., Awaitable[Hashable | Sequence[Hashable]]] | Runnable[Any, Hashable | Sequence[Hashable]]`）：决定接下来执行一个或多个节点的可调用对象。没有 `path_map` 时，直接返回节点名；如果返回 `END`，这条路径结束。
- <span id="path_map"></span>`path_map`（`dict[Hashable, str] | list[str] | None`）：可选的路由结果与目标节点名之间的映射，也可传入节点名列表。省略后，`path` 返回的值应为节点名。 默认值为 `None`。

## 返回值 {#returns}

当前图构建器实例，可继续链式调用。
