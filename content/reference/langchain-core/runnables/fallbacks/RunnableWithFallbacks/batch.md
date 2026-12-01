---
source: https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/batch
title: batch
kind: method
descriptionZh: 批量运行原始组件，针对失败的输入依次尝试后备组件。
qualifiedName: langchain_core.runnables.fallbacks.RunnableWithFallbacks.batch
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/fallbacks.py#L264
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

批量运行原始组件，针对失败的输入依次尝试后备组件。

## 签名 {#signature}

```python
def batch(self, inputs: list[Input], config: RunnableConfig | list[RunnableConfig] | None=None, *, return_exceptions: bool=False, **kwargs: Any | None) -> list[Output]:
    ...
```
