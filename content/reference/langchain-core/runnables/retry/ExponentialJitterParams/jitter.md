---
source: https://reference.langchain.com/python/langchain-core/runnables/retry/ExponentialJitterParams/jitter
title: jitter
kind: attribute
descriptionZh: 控制附加随机等待时间的上限。
qualifiedName: langchain_core.runnables.retry.ExponentialJitterParams.jitter
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/retry.py#L46
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

通过 `random.uniform(0, jitter)` 采样的随机附加等待时间。

## 签名 {#signature}

```python
jitter: float
```
