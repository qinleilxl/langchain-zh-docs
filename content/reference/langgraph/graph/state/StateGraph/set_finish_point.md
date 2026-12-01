---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/set_finish_point
title: set_finish_point
kind: method
descriptionZh: 将指定节点标记为图的结束点。
qualifiedName: langgraph.graph.state.StateGraph.set_finish_point
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L1116
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

将节点标记为图的结束点。执行到该节点时，这条路径不再调度后继节点。

源码通过 `add_edge(key, END)` 实现；添加这条边不会移除该节点已有的其他出边。

## 签名 {#signature}

```python
set_finish_point(self, key: str) -> Self
```

## 参数 {#parameters}

- <span id="key"></span>`key`（`str`）：要设为结束点的节点名。

## 返回值 {#returns}

当前图构建器实例，可继续链式调用。
