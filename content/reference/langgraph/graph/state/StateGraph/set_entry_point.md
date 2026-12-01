---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/set_entry_point
title: set_entry_point
kind: method
descriptionZh: 指定进入图后首先执行的节点。
qualifiedName: langgraph.graph.state.StateGraph.set_entry_point
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L1079
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

指定进入图后首先执行的节点。

等同于调用 `add_edge(START, key)`。

## 签名 {#signature}

```python
set_entry_point(self, key: str) -> Self
```

## 参数 {#parameters}

- <span id="key"></span>`key`（`str`）：要设为入口的节点名。

## 返回值 {#returns}

当前图构建器实例，可继续链式调用。
