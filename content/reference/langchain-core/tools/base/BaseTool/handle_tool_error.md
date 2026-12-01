---
source: https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/handle_tool_error
title: handle_tool_error
kind: attribute
descriptionZh: 配置如何处理工具执行期间抛出的 ToolException。
qualifiedName: langchain_core.tools.base.BaseTool.handle_tool_error
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L528
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

设置如何处理工具执行时抛出的 `ToolException`。

设为 `False` 时重新抛出异常。设为 `True` 时，将异常消息作为工具输出。传入字符串时，以该字符串作为输出。传入可调用对象时，将异常传给它，并以它的返回值作为工具输出。

可调用处理器可以返回字符串或消息内容块列表。如果调用工具时带有 `tool_call_id`，处理后的内容会封装为 `status="error"` 的 `ToolMessage`。

## 签名 {#signature}

```python
handle_tool_error: bool | str | Callable[[ToolException], ToolExceptionHandlerOutput] | None = False
```
