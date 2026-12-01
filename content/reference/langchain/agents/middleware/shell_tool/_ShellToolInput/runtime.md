---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/_ShellToolInput/runtime"
title: "runtime"
qualifiedName: "langchain.agents.middleware.shell_tool._ShellToolInput.runtime"
descriptionZh: "Shell 工具使用的运行时上下文。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L500"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

Shell 工具使用的运行时上下文。

当前保留这个字段是一种兼容措施，因为 `args_schema` 无法直接处理注入的 `ToolRuntime`。

## 签名 {#signature}

```python
runtime: Annotated[Any, SkipJsonSchema()] = None
```
