---
source: https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec/ends
title: ends
kind: attribute
descriptionZh: 记录节点声明的潜在目标。
qualifiedName: langgraph.graph._node.StateNodeSpec.ends
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/_node.py#L99
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

记录 `StateGraph.add_node(destinations=...)` 提供的潜在目标，可用节点名元组或以节点名为键、边标签为值的字典表示。这些声明用于图的可视化，并不会决定运行时的路由。

默认值 `EMPTY_SEQ` 是空元组。

## 定义 {#signature}

```python
ends: tuple[str, ...] | dict[str, str] | None = EMPTY_SEQ
```
