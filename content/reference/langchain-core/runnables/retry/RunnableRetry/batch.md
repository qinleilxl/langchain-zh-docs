---
source: https://reference.langchain.com/python/langchain-core/runnables/retry/RunnableRetry/batch
title: batch
kind: method
descriptionZh: 批量运行输入，只对尚未成功且允许重试的输入再次调用。
qualifiedName: langchain_core.runnables.retry.RunnableRetry.batch
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/retry.py#L297
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

批量运行输入，只对尚未成功且允许重试的输入再次调用。

## 签名 {#signature}

```python
def batch(self, inputs: list[Input], config: RunnableConfig | list[RunnableConfig] | None=None, *, return_exceptions: bool=False, **kwargs: Any) -> list[Output]:
    ...
```
