---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/nodes
title: nodes
kind: attribute
descriptionZh: 按节点名保存节点配置。
qualifiedName: langgraph.graph.state.StateGraph.nodes
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L252
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

节点名到 `StateNodeSpec` 的映射。构建器将节点实现、输入模式及其运行策略保存在这里，供验证和编译时使用。

## 定义 {#signature}

```python
nodes: dict[str, StateNodeSpec[Any, ContextT]]
self.nodes = {}
```
