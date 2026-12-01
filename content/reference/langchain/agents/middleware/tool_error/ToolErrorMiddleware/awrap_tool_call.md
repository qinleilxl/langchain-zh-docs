---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_error/ToolErrorMiddleware/awrap_tool_call"
title: "awrap_tool_call"
qualifiedName: "langchain.agents.middleware.tool_error.ToolErrorMiddleware.awrap_tool_call"
descriptionZh: "`wrap_tool_call` 的异步版本。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_error.py#L175"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

`wrap_tool_call` 的异步版本。

如提供 `aon_error` 则使用它，否则使用同步的 `on_error`。同步流程不等待异步回调。

## 签名 {#signature}

```python
async def awrap_tool_call(
    self,
    request: ToolCallRequest,
    handler: Callable[[ToolCallRequest], Awaitable[ToolMessage | Command[Any]]],
) -> ToolMessage | Command[Any]:
    ...
```
