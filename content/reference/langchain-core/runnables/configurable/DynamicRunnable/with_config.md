---
source: https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/with_config
title: with_config
kind: method
descriptionZh: 以给定配置创建动态可运行组件的副本。
qualifiedName: langchain_core.runnables.configurable.DynamicRunnable.with_config
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/configurable.py#L108
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

以给定配置创建动态可运行组件的副本。

## 签名 {#signature}

```python
def with_config(self, config: RunnableConfig | None=None, **kwargs: Any) -> Runnable[Input, Output]:
    ...
```
