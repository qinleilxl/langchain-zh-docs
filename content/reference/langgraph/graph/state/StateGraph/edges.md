---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/edges
title: edges
kind: attribute
descriptionZh: 记录从单个起点通向终点的边。
qualifiedName: langgraph.graph.state.StateGraph.edges
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L253
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

由 `(起始节点名, 目标节点名)` 组成的边集合。调用 `add_edge()` 时若给的是起始节点列表，相关边会存入 `waiting_edges`，不计入这里。

## 定义 {#signature}

```python
edges: set[tuple[str, str]]
self.edges = set()
```
