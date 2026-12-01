---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel/invoke
title: invoke
kind: method
descriptionZh: 将同一输入并行传给各分支，返回按分支名称组织的结果字典。
qualifiedName: langchain_core.runnables.base.RunnableParallel.invoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L4157
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将同一输入并行传给各分支，返回按分支名称组织的结果字典。

## 签名 {#signature}

```python
def invoke(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any) -> dict[str, Any]:
    ...
```
