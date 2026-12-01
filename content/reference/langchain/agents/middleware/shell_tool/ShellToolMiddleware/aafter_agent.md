---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolMiddleware/aafter_agent"
title: "aafter_agent"
qualifiedName: "langchain.agents.middleware.shell_tool.ShellToolMiddleware.aafter_agent"
descriptionZh: "智能体完成时，调用关闭命令并清理资源的异步钩子。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L698"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

智能体完成时，调用关闭命令并清理资源的异步钩子。

## 签名 {#signature}

```python
async def aafter_agent(
    self,
    state: ShellToolState[ResponseT],
    runtime: Runtime[ContextT],
) -> None:
    ...
```

**说明：** 此钩子的实现直接调用 `after_agent()`，使用相同的清理逻辑。
