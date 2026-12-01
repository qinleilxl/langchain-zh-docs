---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator/atransform
title: atransform
kind: method
descriptionZh: 将异步输入流交给异步生成器函数进行转换。
qualifiedName: langchain_core.runnables.base.RunnableGenerator.atransform
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L4685
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将异步输入流交给异步生成器函数进行转换。

## 签名 {#signature}

```python
def atransform(self, input: AsyncIterator[Input], config: RunnableConfig | None=None, **kwargs: Any) -> AsyncIterator[Output]:
    ...
```

## 异常 {#raises}

如果没有配置异步生成器函数，调用此方法会抛出 `NotImplementedError`。
