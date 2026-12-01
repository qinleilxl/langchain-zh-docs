---
source: https://reference.langchain.com/python/langchain-core/runnables/router/RouterRunnable/ainvoke
title: ainvoke
kind: method
descriptionZh: 根据输入的键异步调用对应的可运行组件。
qualifiedName: langchain_core.runnables.router.RouterRunnable.ainvoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/router.py#L119
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

根据输入的键异步调用对应的可运行组件。

## 签名 {#signature}

```python
async def ainvoke(self, input: RouterInput, config: RunnableConfig | None=None, **kwargs: Any | None) -> Output:
    ...
```
