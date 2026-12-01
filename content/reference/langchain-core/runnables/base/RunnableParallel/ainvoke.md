---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel/ainvoke
title: ainvoke
kind: method
descriptionZh: 将同一输入传给各分支并异步执行，返回按分支名称组织的结果字典。
qualifiedName: langchain_core.runnables.base.RunnableParallel.ainvoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L4217
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将同一输入传给各分支并异步执行，返回按分支名称组织的结果字典。

## 签名 {#signature}

```python
async def ainvoke(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any | None) -> dict[str, Any]:
    ...
```
