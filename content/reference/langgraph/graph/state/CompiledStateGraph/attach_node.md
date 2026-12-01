---
source: https://reference.langchain.com/python/langgraph/graph/state/CompiledStateGraph/attach_node
title: attach_node
kind: method
descriptionZh: 将构建器中的节点配置转换为运行时节点。
qualifiedName: langgraph.graph.state.CompiledStateGraph.attach_node
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L1444
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

按节点配置创建 `PregelNode`，连接用于读取状态和写入更新的通道，并传递执行策略。对于 `START`，创建把图输入写入状态通道的内部节点。

## 签名 {#signature}

```python
attach_node(self, key: str, node: StateNodeSpec[Any, ContextT] | None) -> None
```

## 参数 {#parameters}

- <span id="key"></span>`key`（`str`）：要接入的节点名，也可以是特殊起点 `START`。
- <span id="node"></span>`node`（`StateNodeSpec[Any, ContextT] | None`）：节点规格；接入 `START` 时无需提供节点规格，其他节点需要 `StateNodeSpec`。

## 返回值 {#returns}

返回 `None`。

## 异常 {#raises}

`RuntimeError`：`key` 不是 `START`，但 `node` 为 `None`。
