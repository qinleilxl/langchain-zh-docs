---
source: https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/ainvoke
title: ainvoke
kind: method
descriptionZh: 使用 Runnable 接口异步调用工具。
qualifiedName: langchain_core.tools.base.BaseTool.ainvoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L767
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

支持字符串、参数字典或完整的 `ToolCall`。从调用输入中提取工具参数和调用 ID，然后等待 [`arun()`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/arun) 执行并返回其结果。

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
