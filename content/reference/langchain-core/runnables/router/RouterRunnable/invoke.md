---
source: https://reference.langchain.com/python/langchain-core/runnables/router/RouterRunnable/invoke
title: invoke
kind: method
descriptionZh: 按指定键选择可运行组件，并返回其调用结果。
qualifiedName: langchain_core.runnables.router.RouterRunnable.invoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/router.py#L106
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

按指定键选择可运行组件，并返回其调用结果。

## 签名 {#signature}

```python
def invoke(self, input: RouterInput, config: RunnableConfig | None=None, **kwargs: Any) -> Output:
    ...
```
