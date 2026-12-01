---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_emulator/LLMToolEmulator/awrap_tool_call"
title: "awrap_tool_call"
qualifiedName: "langchain.agents.middleware.tool_emulator.LLMToolEmulator.awrap_tool_call"
descriptionZh: "`wrap_tool_call` 的异步版本。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_emulator.py#L192"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

`wrap_tool_call` 的异步版本。

对设置为模拟的工具，使用大语言模型模拟其执行结果。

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
| <span id="request"></span>`request` | `ToolCallRequest` | 是 | 待判断是否需要模拟的工具调用请求。 |
| <span id="handler"></span>`handler` | `Callable[[ToolCallRequest], Awaitable[ToolMessage \| Command[Any]]]` | 是 | 执行工具的异步回调，可调用多次。 |

## 返回值 {#returns}

`ToolMessage | Command[Any]`

如果配置为模拟该工具，返回包含模拟结果的 `ToolMessage`；否则调用处理程序正常执行工具。
