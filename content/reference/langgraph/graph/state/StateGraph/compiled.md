---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/compiled
title: compiled
kind: attribute
descriptionZh: 记录状态图构建器是否已完成验证。
qualifiedName: langgraph.graph.state.StateGraph.compiled
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L258
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

构建器初始化时为 `False`；`validate()` 成功后设为 `True`，编译也会调用该方法。此标志不表示构建器本身能够执行；可执行对象仍由 `compile()` 返回。

## 定义 {#signature}

```python
compiled: bool
self.compiled = False
```
