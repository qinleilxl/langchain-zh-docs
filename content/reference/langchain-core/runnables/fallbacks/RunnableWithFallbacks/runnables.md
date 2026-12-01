---
source: https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/runnables
title: runnables
kind: property
descriptionZh: 按尝试顺序遍历原始组件及其后备组件。
qualifiedName: langchain_core.runnables.fallbacks.RunnableWithFallbacks.runnables
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/fallbacks.py#L155
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

依次遍历原 `Runnable` 及其各后备组件的迭代器。

## 签名 {#signature}

```python
runnables: Iterator[Runnable[Input, Output]]
```
