---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/auto_mode/AutoModeMiddleware/awrap_tool_call"
title: "awrap_tool_call"
qualifiedName: "langchain.agents.middleware.auto_mode.AutoModeMiddleware.awrap_tool_call"
descriptionZh: "异步执行低风险的工具调用，或返回调用被阻止的结果。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/auto_mode.py#L206"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

异步执行低风险的工具调用，或返回调用被阻止的结果。

## 签名 {#signature}

```python
async def awrap_tool_call(
    self,
    request: ToolCallRequest,
    handler: Callable[[ToolCallRequest], Awaitable[ToolMessage | Command[Any]]],
) -> ToolMessage | Command[Any]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="request"></span>`request` | `ToolCallRequest` | 是 | 工具调用请求及当前智能体状态。 |
| <span id="handler"></span>`handler` | `Callable[[ToolCallRequest], Awaitable[ToolMessage \| Command[Any]]]` | 是 | 执行工具的异步可调用对象。 |

## 返回值 {#returns}

`ToolMessage | Command[Any]`

低风险调用的工具结果，或调用被阻止时的错误 `ToolMessage`。
