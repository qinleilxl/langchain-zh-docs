---
source: https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/afunc
title: afunc
kind: attribute
descriptionZh: 对输入执行异步副作用的可选函数。
qualifiedName: langchain_core.runnables.passthrough.RunnablePassthrough.afunc
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/passthrough.py#L141
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

对输入执行异步副作用的可选函数。

## 签名 {#signature}

```python
afunc: Callable[[Other], Awaitable[None]] | Callable[[Other, RunnableConfig], Awaitable[None]] | None = None
```
