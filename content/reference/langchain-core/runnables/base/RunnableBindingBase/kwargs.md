---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/kwargs
title: kwargs
kind: attribute
descriptionZh: 运行时传给底层 `Runnable` 的关键字参数。
qualifiedName: langchain_core.runnables.base.RunnableBindingBase.kwargs
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L5851
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

运行时传给底层 `Runnable` 的关键字参数。

例如，调用此绑定组件时，会将原始输入和这些附加关键字参数一并传给底层 `Runnable`。

## 签名 {#signature}

```python
kwargs: Mapping[str, Any] = Field(default_factory=dict)
```
