---
source: https://reference.langchain.com/python/langchain-core/runnables/branch/RunnableBranch/ainvoke
title: ainvoke
kind: method
descriptionZh: 异步检查分支条件，调用第一个匹配的分支；无匹配时调用默认分支。
qualifiedName: langchain_core.runnables.branch.RunnableBranch.ainvoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/branch.py#L243
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步检查分支条件，调用第一个匹配的分支；无匹配时调用默认分支。

## 签名 {#signature}

```python
async def ainvoke(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any) -> Output:
    ...
```
