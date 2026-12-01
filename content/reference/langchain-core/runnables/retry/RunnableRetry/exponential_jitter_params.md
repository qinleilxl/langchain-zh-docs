---
source: https://reference.langchain.com/python/langchain-core/runnables/retry/RunnableRetry/exponential_jitter_params
title: exponential_jitter_params
kind: attribute
descriptionZh: 传给 `tenacity.wait_exponential_jitter` 的参数：`initial`、`max`、`exp_base` 和 `jitter`，类型均为 `float`。
qualifiedName: langchain_core.runnables.retry.RunnableRetry.exponential_jitter_params
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/retry.py#L132
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

传给 `tenacity.wait_exponential_jitter` 的参数：`initial`、`max`、`exp_base` 和 `jitter`，类型均为 `float`。

## 签名 {#signature}

```python
exponential_jitter_params: ExponentialJitterParams | None = None
```
