---
source: https://reference.langchain.com/python/langchain-core/runnables/router/RouterRunnable/astream
title: astream
kind: method
descriptionZh: 按键选择组件，异步生成该组件的流式输出。
qualifiedName: langchain_core.runnables.router.RouterRunnable.astream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/router.py#L224
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

按键选择组件，异步生成该组件的流式输出。

## 签名 {#signature}

```python
async def astream(self, input: RouterInput, config: RunnableConfig | None=None, **kwargs: Any | None) -> AsyncIterator[Output]:
    ...
```
