---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/schemas
title: schemas
kind: attribute
descriptionZh: 记录每种已登记模式的通道和托管字段。
qualifiedName: langgraph.graph.state.StateGraph.schemas
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L255
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

映射的外层键是模式类型，内层键是字段名，值是通道或托管值定义。编译器利用这些映射确定节点和分支可以读取哪些字段。

## 定义 {#signature}

```python
schemas: dict[type[Any], dict[str, BaseChannel | ManagedValueSpec]]
self.schemas = {}
```
