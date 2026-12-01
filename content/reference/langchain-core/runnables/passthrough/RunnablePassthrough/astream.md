---
source: https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/astream
title: astream
kind: method
descriptionZh: 将单个输入作为异步流传递，并执行已配置的函数。
qualifiedName: langchain_core.runnables.passthrough.RunnablePassthrough.astream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/passthrough.py#L335
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将单个输入作为异步流传递，并执行已配置的函数。

## 签名 {#signature}

```python
async def astream(self, input: Other, config: RunnableConfig | None=None, **kwargs: Any) -> AsyncIterator[Other]:
    ...
```
