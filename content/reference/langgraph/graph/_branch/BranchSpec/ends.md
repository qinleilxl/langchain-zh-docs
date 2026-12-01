---
source: https://reference.langchain.com/python/langgraph/graph/_branch/BranchSpec/ends
title: ends
kind: attribute
descriptionZh: 将条件分支的路由结果映射为实际节点名。
qualifiedName: langgraph.graph._branch.BranchSpec.ends
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/_branch.py#L85
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

路由结果到目标节点名的映射。`None` 表示不做映射，路由结果可直接给出目标节点名。路由返回的 `Send` 对象不经过此映射。

## 定义 {#signature}

```python
ends: dict[Hashable, str] | None
```
