---
source: https://reference.langchain.com/python/langchain-core/runnables/router/RouterRunnable/abatch
title: abatch
kind: method
descriptionZh: 根据每个输入的键异步调用对应的可运行组件。
qualifiedName: langchain_core.runnables.router.RouterRunnable.abatch
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/router.py#L172
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

根据每个输入的键异步调用对应的可运行组件。

## 签名 {#signature}

```python
async def abatch(self, inputs: list[RouterInput], config: RunnableConfig | list[RunnableConfig] | None=None, *, return_exceptions: bool=False, **kwargs: Any | None) -> list[Output]:
    ...
```
