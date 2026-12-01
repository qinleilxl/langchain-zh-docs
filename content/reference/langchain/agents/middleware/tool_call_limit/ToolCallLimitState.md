---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitState"
title: "ToolCallLimitState"
qualifiedName: "langchain.agents.middleware.tool_call_limit.ToolCallLimitState"
descriptionZh: "`ToolCallLimitMiddleware` 使用的状态模式。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_call_limit.py#L36"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

`ToolCallLimitMiddleware` 使用的状态模式。

在 `AgentState` 的基础上添加用于记录工具调用次数的字段。

计数字段为字典，将工具名称映射到执行次数。因此，可以让不同的中间件实例各自独立追踪不同的工具。特殊键 `'__all__'` 用于全局统计所有工具的调用次数。

## 签名 {#signature}

```python
class ToolCallLimitState(AgentState[ResponseT]):
    ...
```

## 继承关系 {#extends}

- `AgentState[ResponseT]`

## 类型参数 {#type-parameters}

- `ResponseT`：结构化响应的类型，默认为 `Any`。

## 属性 {#properties}

- <span id="member-thread_tool_call_count-0"></span>[`thread_tool_call_count`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitState/thread_tool_call_count)：工具名到会话线程累计调用次数的映射，`'__all__'` 键记录全部工具的调用次数。
- <span id="member-run_tool_call_count-1"></span>[`run_tool_call_count`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitState/run_tool_call_count)：工具名到本次运行调用次数的映射，`'__all__'` 键记录全部工具的调用次数。

## 继承的成员 {#inherited-members}

### `AgentState`

- <span id="inherited-AgentState-messages-0"></span>[`messages`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState/messages)
- <span id="inherited-AgentState-jump_to-1"></span>[`jump_to`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState/jump_to)
- <span id="inherited-AgentState-structured_response-2"></span>[`structured_response`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState/structured_response)
