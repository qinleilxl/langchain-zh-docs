---
source: https://reference.langchain.com/python/langgraph/graph/state/StateGraph/branches
title: branches
kind: attribute
descriptionZh: 按起始节点和分支名称保存条件分支。
qualifiedName: langgraph.graph.state.StateGraph.branches
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L254
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

记录图的条件分支。外层键是起始节点名，内层键是分支名，值是 `BranchSpec`。`add_conditional_edges()` 会将新分支登记在这里。

## 定义 {#signature}

```python
branches: defaultdict[str, dict[str, BranchSpec]]
self.branches = defaultdict(dict)
```
