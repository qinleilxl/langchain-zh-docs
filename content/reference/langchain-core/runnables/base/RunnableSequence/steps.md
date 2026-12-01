---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence/steps
title: steps
kind: property
descriptionZh: 按执行顺序列出组成此序列的所有 `Runnable`。
qualifiedName: langchain_core.runnables.base.RunnableSequence.steps
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L3240
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

按执行顺序列出组成此序列的所有 `Runnable`。

## 签名 {#signature}

```python
steps: list[Runnable[Any, Any]]
```

## 返回值 {#returns}

`list[Runnable[Any, Any]]`

`Runnable` 列表。
