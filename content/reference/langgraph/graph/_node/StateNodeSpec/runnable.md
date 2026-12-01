---
source: https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec/runnable
title: runnable
kind: attribute
descriptionZh: 要运行的节点实现。
qualifiedName: langgraph.graph._node.StateNodeSpec.runnable
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/_node.py#L92
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

节点执行时调用的对象。类型为 `StateNode`，可以是匹配节点签名的可调用对象，也可以是 `Runnable`。

## 定义 {#signature}

```python
runnable: StateNode[NodeInputT, ContextT]
```
