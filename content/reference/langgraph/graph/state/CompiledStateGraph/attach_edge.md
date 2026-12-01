---
source: https://reference.langchain.com/python/langgraph/graph/state/CompiledStateGraph/attach_edge
title: attach_edge
kind: method
descriptionZh: 为编译后的状态图接入单起点或多起点边。
qualifiedName: langgraph.graph.state.CompiledStateGraph.attach_edge
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L1555
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

为编译后的图接入一条边。单起点时，由起始节点向终点的触发通道写入；多起点时，通过屏障通道等待所有起始节点。

目标为 `END` 时不创建触发通道。

## 签名 {#signature}

```python
attach_edge(self, starts: str | Sequence[str], end: str) -> None
```

## 参数 {#parameters}

- <span id="starts"></span>`starts`（`str | Sequence[str]`）：起始节点名，或起始节点名序列。
- <span id="end"></span>`end`（`str`）：目标节点名。

## 返回值 {#returns}

返回 `None`。
