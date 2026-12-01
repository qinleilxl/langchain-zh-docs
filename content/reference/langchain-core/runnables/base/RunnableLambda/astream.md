---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda/astream
title: astream
kind: method
descriptionZh: 将单个输入包装为异步迭代器，并流式生成异步输出。
qualifiedName: langchain_core.runnables.base.RunnableLambda.astream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L5550
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将单个输入包装为异步迭代器，并流式生成异步输出。

## 签名 {#signature}

```python
async def astream(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any | None) -> AsyncIterator[Output]:
    ...
```
