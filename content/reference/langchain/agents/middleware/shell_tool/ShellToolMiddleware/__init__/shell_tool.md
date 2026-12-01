---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolMiddleware/__init__/shell_tool"
title: "shell_tool"
qualifiedName: "langchain.agents.middleware.shell_tool.ShellToolMiddleware.__init__.shell_tool"
descriptionZh: "构造函数内部注册的工具包装函数，从当前工具运行时获取或新建 Shell 会话资源，然后执行本次工具请求。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L605"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

构造函数内部注册的工具包装函数，从当前工具运行时获取或新建 Shell 会话资源，然后执行本次工具请求。

## 签名 {#signature}

```python
def shell_tool(
    *,
    runtime: ToolRuntime[None, ShellToolState],
    command: str | None = None,
    restart: bool = False,
) -> ToolMessage | str:
    ...
```

**说明：** 这是中间件内部的嵌套函数，不能作为模块级函数导入。`runtime` 由运行环境注入。
