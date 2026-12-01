---
source: https://reference.langchain.com/python/langchain-core/runnables/configurable/RunnableConfigurableAlternatives/alternatives
title: alternatives
kind: attribute
descriptionZh: 可以在运行时从中选择的备选项。
qualifiedName: langchain_core.runnables.configurable.RunnableConfigurableAlternatives.alternatives
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/configurable.py#L534
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

可以在运行时从中选择的备选项。

## 签名 {#signature}

```python
alternatives: dict[str, Runnable[Input, Output] | Callable[[], Runnable[Input, Output]]]
```
