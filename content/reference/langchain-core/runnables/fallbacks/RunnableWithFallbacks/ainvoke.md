---
source: https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/ainvoke
title: ainvoke
kind: method
descriptionZh: 异步运行原始组件，遇到指定异常时依次尝试后备组件。
qualifiedName: langchain_core.runnables.fallbacks.RunnableWithFallbacks.ainvoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/fallbacks.py#L214
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步运行原始组件，遇到指定异常时依次尝试后备组件。

## 签名 {#signature}

```python
async def ainvoke(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any | None) -> Output:
    ...
```
