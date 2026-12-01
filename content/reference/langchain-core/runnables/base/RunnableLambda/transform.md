---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda/transform
title: transform
kind: method
descriptionZh: 收集同步输入，再调用已包装的同步函数生成输出。
qualifiedName: langchain_core.runnables.base.RunnableLambda.transform
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L5414
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

收集同步输入，再调用已包装的同步函数生成输出。

## 签名 {#signature}

```python
def transform(self, input: Iterator[Input], config: RunnableConfig | None=None, **kwargs: Any | None) -> Iterator[Output]:
    ...
```

## 异常 {#raises}

如果底层只提供了异步函数，则无法同步转换输入流，此时会抛出 `TypeError`。可改用 `atransform`。
