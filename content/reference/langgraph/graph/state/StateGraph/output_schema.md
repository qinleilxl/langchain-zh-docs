---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/output_schema
title: output_schema
kind: attribute
descriptionZh: 定义图执行后对外返回的字段和类型。
qualifiedName: langgraph.graph.state.StateGraph.output_schema
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L263
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

图的输出模式。构造 `StateGraph` 时如果没有指定 `output_schema`，会使用 `state_schema`。

## 定义 {#signature}

```python
output_schema: type[OutputT]
self.output_schema = cast(type[OutputT], output_schema or state_schema)
```
