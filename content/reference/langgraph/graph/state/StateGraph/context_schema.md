---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/context_schema
title: context_schema
kind: attribute
descriptionZh: 定义单次运行中节点可读取的上下文结构。
qualifiedName: langgraph.graph.state.StateGraph.context_schema
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L264
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

单次运行上下文的模式，例如节点所需的用户标识或数据库连接。与节点共享并更新的图状态不同，这类上下文数据通过运行时对象提供。

## 定义 {#signature}

```python
context_schema: type[ContextT] | None
self.context_schema = context_schema
```
