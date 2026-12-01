---
kind: "alias"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ExitBehavior"
title: "ExitBehavior"
qualifiedName: "langchain.agents.middleware.tool_call_limit.ExitBehavior"
descriptionZh: "超出工具调用次数上限时的执行方式。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_call_limit.py#L23"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

超出工具调用次数上限时的执行方式。

- `'continue'`：用错误消息阻止超限的工具调用，让其他工具继续执行（默认）。
- `'error'`：抛出 `ToolCallLimitExceededError` 异常。
- `'end'`：立即停止执行。每个超限的工具调用都会收到一条 `ToolMessage`，另有一条 `AIMessage` 说明停止原因。同一条 `AIMessage` 中尚待执行的其他工具调用（例如并行调用）也会被跳过，并各自收到一条解释原因的 `ToolMessage`。

## 签名 {#signature}

```python
ExitBehavior = Literal['continue', 'error', 'end']
```
