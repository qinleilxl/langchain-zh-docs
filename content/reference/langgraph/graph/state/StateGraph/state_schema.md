---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/state_schema
title: state_schema
kind: attribute
descriptionZh: 定义各节点共同读写的图状态结构。
qualifiedName: langgraph.graph.state.StateGraph.state_schema
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L261
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

图的共享状态模式。模式中的字段决定可用的状态键，也可以用 `Annotated` 给字段指定合并更新时使用的归约函数。

## 定义 {#signature}

```python
state_schema: type[StateT]
self.state_schema = state_schema
```
