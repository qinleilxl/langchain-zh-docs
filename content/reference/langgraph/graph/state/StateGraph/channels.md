---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/channels
title: channels
kind: attribute
descriptionZh: 保存按状态字段名索引的通道。
qualifiedName: langgraph.graph.state.StateGraph.channels
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L256
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

状态键及其对应的 `BaseChannel` 对象。构建器注册模式时会在这里记录常规通道，托管值则单独保存在 `managed` 中。

## 定义 {#signature}

```python
channels: dict[str, BaseChannel]
self.channels = {}
```
