---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/input_schema
title: input_schema
kind: attribute
descriptionZh: 定义可传入图的字段和类型。
qualifiedName: langgraph.graph.state.StateGraph.input_schema
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L262
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

图的输入模式。构造 `StateGraph` 时如果没有指定 `input_schema`，会使用 `state_schema`。

## 定义 {#signature}

```python
input_schema: type[InputT]
self.input_schema = cast(type[InputT], input_schema or state_schema)
```
