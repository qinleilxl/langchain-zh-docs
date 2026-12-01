---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda/deps
title: deps
kind: property
descriptionZh: 此 `Runnable` 的依赖组件。
qualifiedName: langchain_core.runnables.base.RunnableLambda.deps
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L5088
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

此 `Runnable` 的依赖组件。

## 签名 {#signature}

```python
deps: list[Runnable[Any, Any]]
```

## 返回值 {#returns}

`list[Runnable[Any, Any]]`

此 `Runnable` 的依赖组件。函数非局部变量中的 `Runnable` 会被视为依赖项。
