---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolMiddleware/abefore_agent"
title: "abefore_agent"
qualifiedName: "langchain.agents.middleware.shell_tool.ShellToolMiddleware.abefore_agent"
descriptionZh: "异步启动 Shell 会话并运行配置的启动命令。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L672"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

异步启动 Shell 会话并运行配置的启动命令。

## 签名 {#signature}

```python
async def abefore_agent(
    self,
    state: ShellToolState[ResponseT],
    runtime: Runtime[ContextT],
) -> dict[str, Any] | None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="state"></span>`state` | `ShellToolState[ResponseT]` | 是 | 当前智能体状态。 |
| <span id="runtime"></span>`runtime` | `Runtime[ContextT]` | 是 | 运行时上下文。 |

## 返回值 {#returns}

`dict[str, Any] | None`

要写入智能体状态的 Shell 会话资源。

**说明：** 此钩子在执行器中调用同步的 `before_agent()`，避免在等待启动时阻塞异步事件循环。
