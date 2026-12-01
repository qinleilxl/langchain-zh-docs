---
source: https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/exception_key
title: exception_key
kind: attribute
descriptionZh: 指定向后备组件传递异常时使用的字典键。
qualifiedName: langchain_core.runnables.fallbacks.RunnableWithFallbacks.exception_key
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/fallbacks.py#L98
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

若此处提供字符串，则以该字符串为键，把已处理的异常加入传给后备组件的输入。

若为 `None`，则不将异常传给后备组件。

启用此选项时，原 `Runnable` 及其后备组件都必须能接受字典作为输入。

## 签名 {#signature}

```python
exception_key: str | None = None
```
