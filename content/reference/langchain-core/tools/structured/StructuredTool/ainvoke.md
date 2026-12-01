---
source: https://reference.langchain.com/python/langchain-core/tools/structured/StructuredTool/ainvoke
title: ainvoke
kind: method
descriptionZh: 异步调用结构化工具，未配置协程时改在线程池中执行同步调用。
qualifiedName: langchain_core.tools.structured.StructuredTool.ainvoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/structured.py#L114
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

如果已配置协程函数，使用父类的异步调用接口；否则由 `run_in_executor` 在线程池中执行同步的 `invoke()`。两种情况下都可传递调用配置。

## 签名 {#signature}

```python
async def ainvoke(
    self,
    input: str | dict[str, Any] | ToolCall,
    config: RunnableConfig | None = None,
    **kwargs: Any,
) -> Any:
    ...
```
