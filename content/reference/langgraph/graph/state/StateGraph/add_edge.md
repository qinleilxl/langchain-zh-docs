---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_edge
title: add_edge
kind: method
descriptionZh: 添加从一个或多个起始节点通向目标节点的有向边。
qualifiedName: langgraph.graph.state.StateGraph.add_edge
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L928
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

添加从一个起始节点或一组起始节点通往目标节点的有向边。

只有一个起始节点时，图会等该节点执行完毕，再执行目标节点。有多个起始节点时，图会等这组节点全部执行完毕。

## 签名 {#signature}

```python
add_edge(self, start_key: str | list[str], end_key: str) -> Self
```

## 参数 {#parameters}

- <span id="start_key"></span>`start_key`（`str | list[str]`）：边的起始节点名，可以是一个名称，也可以是名称列表。
- <span id="end_key"></span>`end_key`（`str`）：边的目标节点名。

## 返回值 {#returns}

当前 `StateGraph` 实例，可继续链式调用。

## 异常 {#raises}

`ValueError`：如果把 `END` 用作起点或把 `START` 用作终点，会立即报错。传入起点列表时，需要预先添加各起始节点和非 `END` 的目标节点。单起点边引用的节点是否存在，会在图验证时检查。
