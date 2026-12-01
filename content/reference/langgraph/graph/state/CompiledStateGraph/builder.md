---
source: https://reference.langchain.com/python/langgraph/graph/state/CompiledStateGraph/builder
title: builder
kind: attribute
descriptionZh: 编译此图时使用的 StateGraph 构建器。
qualifiedName: langgraph.graph.state.CompiledStateGraph.builder
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L1421
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

创建此编译图的 `StateGraph` 实例。编译后的图使用构建器的状态、输入和输出模式来生成模式定义、读取状态并连接节点。

## 定义 {#signature}

```python
builder: StateGraph[StateT, ContextT, InputT, OutputT]
self.builder = builder
```
