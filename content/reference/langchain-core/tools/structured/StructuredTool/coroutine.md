---
source: https://reference.langchain.com/python/langchain-core/tools/structured/StructuredTool/coroutine
title: coroutine
kind: attribute
descriptionZh: 结构化工具用于异步执行的协程函数。
qualifiedName: langchain_core.tools.structured.StructuredTool.coroutine
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/structured.py#L106
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于异步执行的协程函数。

## 签名 {#signature}

```python
coroutine: Annotated[Callable[..., Awaitable[Any]] | None, _JsonCallableFallback] = None
```

用于异步执行此结构化工具的协程函数，默认为 `None`。异步调用时若未设置此字段，工具会回退到同步实现。
