---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence/batch
title: batch
kind: method
descriptionZh: 对一批输入执行序列，逐步调用各组件的批处理方法。
qualifiedName: langchain_core.runnables.base.RunnableSequence.batch
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L3524
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

对一批输入执行序列，逐步调用各组件的批处理方法。

## 签名 {#signature}

```python
def batch(self, inputs: list[Input], config: RunnableConfig | list[RunnableConfig] | None=None, *, return_exceptions: bool=False, **kwargs: Any | None) -> list[Output]:
    ...
```
