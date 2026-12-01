---
source: https://reference.langchain.com/python/langchain-core/runnables/branch/RunnableBranch/branches
title: branches
kind: attribute
descriptionZh: 保存用于分支选择的条件及对应的可运行组件。
qualifiedName: langchain_core.runnables.branch.RunnableBranch.branches
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/branch.py#L70
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

保存条件和对应执行组件的 `(condition, Runnable)` 配对列表。

## 签名 {#signature}

```python
branches: Sequence[tuple[Runnable[Input, bool], Runnable[Input, Output]]]
```
