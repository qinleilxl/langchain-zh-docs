---
source: https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig/max_concurrency
title: max_concurrency
kind: attribute
descriptionZh: 允许同时执行的最大调用数。
qualifiedName: langchain_core.runnables.config.RunnableConfig.max_concurrency
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L103
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

允许同时执行的最大调用数。

未提供时，使用 `ThreadPoolExecutor` 的默认值。

## 签名 {#signature}

```python
max_concurrency: int | None
```
