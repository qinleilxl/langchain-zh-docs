---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/waiting_edges
title: waiting_edges
kind: attribute
descriptionZh: 保存必须等所有起始节点都完成的边。
qualifiedName: langgraph.graph.state.StateGraph.waiting_edges
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L259
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

每条记录为 `(起始节点名元组, 目标节点名)`。编译时会把多起点边接到屏障通道，由它等待这一组节点全部完成。

## 定义 {#signature}

```python
waiting_edges: set[tuple[tuple[str, ...], str]]
self.waiting_edges = set()
```
