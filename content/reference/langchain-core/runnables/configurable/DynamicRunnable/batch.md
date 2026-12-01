---
source: https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/batch
title: batch
kind: method
descriptionZh: 根据每个输入的配置准备组件，再处理该批输入。
qualifiedName: langchain_core.runnables.configurable.DynamicRunnable.batch
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/configurable.py#L154
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

根据每个输入的配置准备组件，再处理该批输入。

## 签名 {#signature}

```python
def batch(self, inputs: list[Input], config: RunnableConfig | list[RunnableConfig] | None=None, *, return_exceptions: bool=False, **kwargs: Any | None) -> list[Output]:
    ...
```
