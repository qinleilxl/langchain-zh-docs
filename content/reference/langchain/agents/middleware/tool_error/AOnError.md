---
kind: "alias"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_error/AOnError"
title: "AOnError"
qualifiedName: "langchain.agents.middleware.tool_error.AOnError"
descriptionZh: "异步处理程序：返回要放入错误 `ToolMessage` 的内容；如返回 `None` 或不返回值，异常会继续向上传播。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_error.py#L32"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

异步处理程序：返回要放入错误 `ToolMessage` 的内容；如返回 `None` 或不返回值，异常会继续向上传播。

## 签名 {#signature}

```python
AOnError = Callable[[Exception, ToolCallRequest], Awaitable[str | list[ContentBlock] | None]]
```
