---
source: https://reference.langchain.com/python/langgraph/graph/_node/StateNode
title: StateNode
kind: alias
descriptionZh: 描述可注册为状态图节点的 Python 类型别名。
qualifiedName: langgraph.graph._node.StateNode
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/_node.py#L76
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

表示可以注册为状态图节点的可调用对象或 `Runnable`。可调用对象接收节点状态；类型别名还涵盖接收 `RunnableConfig`、`StreamWriter`、`BaseStore` 或 `Runtime` 的签名。

联合类型中的下划线开头名称是内部协议，用来表达不同的调用签名。添加节点通常应使用 `StateGraph.add_node()`，无需直接实现这些协议。

## 定义 {#signature}

```python
StateNode: TypeAlias = (
    _Node[NodeInputT]
    | _NodeWithConfig[NodeInputT]
    | _NodeWithWriter[NodeInputT]
    | _NodeWithStore[NodeInputT]
    | _NodeWithWriterStore[NodeInputT]
    | _NodeWithConfigWriter[NodeInputT]
    | _NodeWithConfigStore[NodeInputT]
    | _NodeWithConfigWriterStore[NodeInputT]
    | _NodeWithRuntime[NodeInputT, ContextT]
    | Runnable[NodeInputT, Any]
)
```
