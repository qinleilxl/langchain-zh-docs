---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda/atransform
title: atransform
kind: method
descriptionZh: 收集异步输入，再调用已包装的函数生成输出。
qualifiedName: langchain_core.runnables.base.RunnableLambda.atransform
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L5535
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

收集异步输入，再调用已包装的函数生成输出。

## 签名 {#signature}

```python
async def atransform(self, input: AsyncIterator[Input], config: RunnableConfig | None=None, **kwargs: Any | None) -> AsyncIterator[Output]:
    ...
```
