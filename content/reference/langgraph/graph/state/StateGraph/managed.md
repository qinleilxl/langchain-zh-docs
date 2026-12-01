---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/managed
title: managed
kind: attribute
descriptionZh: 保存按状态字段名索引的托管值定义。
qualifiedName: langgraph.graph.state.StateGraph.managed
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L257
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

记录托管值的名称及其 `ManagedValueSpec`。这些字段由运行时管理，不作为普通通道存入 `channels`；输入和输出模式都不允许包含托管字段。

## 定义 {#signature}

```python
managed: dict[str, ManagedValueSpec]
self.managed = {}
```
