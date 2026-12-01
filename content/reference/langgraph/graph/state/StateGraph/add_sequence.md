---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_sequence
title: add_sequence
kind: method
descriptionZh: 按给定顺序添加并连接一组节点。
qualifiedName: langgraph.graph.state.StateGraph.add_sequence
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L1032
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

添加一组按给定顺序执行的节点。此方法连接序列中的相邻节点；设置图的入口仍需使用 `set_entry_point()` 或添加从 `START` 出发的边。

## 签名 {#signature}

```python
add_sequence(
    self,
    nodes: Sequence[
        StateNode[NodeInputT, ContextT]
        | tuple[str, StateNode[NodeInputT, ContextT]]
    ],
) -> Self
```

## 参数 {#parameters}

- <span id="nodes"></span>`nodes`（`Sequence[StateNode[NodeInputT, ContextT] | tuple[str, StateNode[NodeInputT, ContextT]]]`）：节点序列，每项可以是接收 `state` 参数的 `StateNode`，也可以是 `(name, StateNode)` 元组。未指定名称时，会从节点对象（例如 `Runnable` 或可调用对象）推断名称。节点按给定顺序执行。

## 返回值 {#returns}

当前 `StateGraph` 实例，可继续链式调用。

## 异常 {#raises}

`ValueError`：序列为空或节点名与已注册节点重复。若要使用两个同名的可调用对象（例如 `lambda`），应给它们分别指定名称。
