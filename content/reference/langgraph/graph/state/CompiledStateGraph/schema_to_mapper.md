---
source: https://reference.langchain.com/python/langgraph/graph/state/CompiledStateGraph/schema_to_mapper
title: schema_to_mapper
kind: attribute
descriptionZh: 缓存各输入模式使用的状态转换函数。
qualifiedName: langgraph.graph.state.CompiledStateGraph.schema_to_mapper
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L1422
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

将模式类型映射到状态转换函数的字典。图在接入节点或条件分支时可复用已有的转换函数；值为 `None` 表示无需为对应模式转换输入。

## 定义 {#signature}

```python
schema_to_mapper: dict[type[Any], Callable[[Any], Any] | None]
self.schema_to_mapper = schema_to_mapper
```
