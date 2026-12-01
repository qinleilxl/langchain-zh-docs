---
source: https://reference.langchain.com/python/langgraph/graph/_branch/BranchSpec/path
title: path
kind: attribute
descriptionZh: 执行条件分支时用来选择目标的 Runnable。
qualifiedName: langgraph.graph._branch.BranchSpec.path
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/_branch.py#L84
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

运行条件分支时调用的 `Runnable`。它根据收到的状态返回一个可哈希的路由结果，或由多个此类结果组成的列表。

## 定义 {#signature}

```python
path: Runnable[Any, Hashable | list[Hashable]]
```
