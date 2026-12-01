---
source: https://reference.langchain.com/python/langchain-core/tools/structured/StructuredTool/func
title: func
kind: attribute
descriptionZh: 结构化工具调用时运行的同步函数。
qualifiedName: langchain_core.tools.structured.StructuredTool.func
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/structured.py#L103
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

调用工具时运行的函数。

## 签名 {#signature}

```python
func: Annotated[Callable[..., Any] | None, _JsonCallableFallback] = None
```

调用该结构化工具时执行的同步函数。默认值为 `None`，可通过 `coroutine` 提供异步实现。
