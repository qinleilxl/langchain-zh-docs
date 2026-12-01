---
source: https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/exceptions_to_handle
title: exceptions_to_handle
kind: attribute
descriptionZh: 允许触发后备策略的异常类型元组。
qualifiedName: langchain_core.runnables.fallbacks.RunnableWithFallbacks.exceptions_to_handle
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/fallbacks.py#L93
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

遇到这些类型的异常才尝试后备组件。

不属于这些异常类型及其子类的异常会立即抛出。

## 签名 {#signature}

```python
exceptions_to_handle: tuple[type[BaseException], ...] = (Exception,)
```
