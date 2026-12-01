---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence/transform
title: transform
kind: method
descriptionZh: 将输入流依次交给序列中的各个组件进行转换。
qualifiedName: langchain_core.runnables.base.RunnableSequence.transform
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L3831
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将输入流依次交给序列中的各个组件进行转换。

## 签名 {#signature}

```python
def transform(self, input: Iterator[Input], config: RunnableConfig | None=None, **kwargs: Any | None) -> Iterator[Output]:
    ...
```
