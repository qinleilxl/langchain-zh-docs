---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitMiddleware"
title: "ModelCallLimitMiddleware"
qualifiedName: "langchain.agents.middleware.model_call_limit.ModelCallLimitMiddleware"
descriptionZh: "记录模型调用次数并实施上限。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_call_limit.py#L94"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

记录模型调用次数并实施上限。

此中间件监控智能体运行时的模型调用次数，并可在达到设定上限时终止智能体。支持分别统计会话线程和单次运行中的调用次数，也可以配置超限后的处理方式。

按会话线程统计：记录模型调用次数，并在同一智能体的多次运行（调用）之间保留累计次数。

按单次运行统计：仅统计智能体本次运行（调用）中的模型调用次数。

## 签名 {#signature}

```python
ModelCallLimitMiddleware(
    *,
    thread_limit: int | None = None,
    run_limit: int | None = None,
    exit_behavior: Literal['end', 'error'] = 'end',
)
```

## 说明 {#description}

**示例**

```python
from langchain.agents.middleware import ModelCallLimitMiddleware
from langchain.agents import create_agent

# Create middleware with limits
call_tracker = ModelCallLimitMiddleware(thread_limit=10, run_limit=5, exit_behavior="end")

agent = create_agent("openai:gpt-5.5", middleware=[call_tracker])

# Agent will automatically jump to end when limits are exceeded
result = await agent.invoke({"messages": [HumanMessage("Help me with a task")]})
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="thread_limit"></span>`thread_limit` | `int \| None` | 否 | 每个会话线程最多允许的模型调用次数。`None` 表示不限制。默认值：`None`。 |
| <span id="run_limit"></span>`run_limit` | `int \| None` | 否 | 每次运行最多允许的模型调用次数。`None` 表示不限制。默认值：`None`。 |
| <span id="exit_behavior"></span>`exit_behavior` | `Literal['end', 'error']` | 否 | 超出上限时的处理方式：`'end'` 直接结束智能体运行，并插入一条说明已超限的 AI 消息；`'error'` 抛出 `ModelCallLimitExceededError`。默认值：`'end'`。 |

## 继承关系 {#extends}

- `AgentMiddleware[ModelCallLimitState[ResponseT], ContextT, ResponseT]`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    *,
    thread_limit: int | None = None,
    run_limit: int | None = None,
    exit_behavior: Literal['end', 'error'] = 'end',
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `thread_limit` | `int \| None` |
| `run_limit` | `int \| None` |
| `exit_behavior` | `Literal['end', 'error']` |

## 异常 {#raises}

- `ValueError`：两个上限均为 `None` 或 `exit_behavior` 无效时抛出。

**说明：** 示例按上游原样保留。其中的 `await agent.invoke(...)` 在实际使用时应改为异步调用 `await agent.ainvoke(...)`，或改用不带 `await` 的同步调用 `agent.invoke(...)`。

## 属性 {#properties}

- <span id="member-state_schema-0"></span>[`state_schema`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitMiddleware/state_schema)：模型调用次数中间件使用的状态模式，为 `ModelCallLimitState`。
- <span id="member-thread_limit-1"></span>[`thread_limit`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitMiddleware/thread_limit)：同一会话线程跨多次运行最多允许的模型调用次数；`None` 表示不设上限。
- <span id="member-run_limit-2"></span>[`run_limit`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitMiddleware/run_limit)：单次运行最多允许的模型调用次数；`None` 表示不设上限。
- <span id="member-exit_behavior-3"></span>[`exit_behavior`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitMiddleware/exit_behavior)：达到限制后的行为：`"end"` 结束智能体运行，`"error"` 抛出异常。

## 方法 {#methods}

- <span id="member-before_model-0"></span>[`before_model()`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitMiddleware/before_model)：在调用模型前检查调用上限。
- <span id="member-abefore_model-1"></span>[`abefore_model()`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitMiddleware/abefore_model)：在调用模型前异步检查调用上限。
- <span id="member-after_model-2"></span>[`after_model()`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitMiddleware/after_model)：在模型调用后增加模型调用计数。
- <span id="member-aafter_model-3"></span>[`aafter_model()`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitMiddleware/aafter_model)：在模型调用后异步增加模型调用计数。

## 继承的成员 {#inherited-members}

### `AgentMiddleware`

- <span id="inherited-AgentMiddleware-tools-0"></span>[`tools`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/tools)
- <span id="inherited-AgentMiddleware-trace_policy-1"></span>[`trace_policy`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/trace_policy)
- <span id="inherited-AgentMiddleware-transformers-2"></span>[`transformers`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/transformers)
- <span id="inherited-AgentMiddleware-name-3"></span>[`name`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/name)
- <span id="inherited-AgentMiddleware-before_agent-0"></span>[`before_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_agent)
- <span id="inherited-AgentMiddleware-abefore_agent-1"></span>[`abefore_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_agent)
- <span id="inherited-AgentMiddleware-wrap_model_call-2"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_model_call)
- <span id="inherited-AgentMiddleware-awrap_model_call-3"></span>[`awrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_model_call)
- <span id="inherited-AgentMiddleware-after_agent-4"></span>[`after_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_agent)
- <span id="inherited-AgentMiddleware-aafter_agent-5"></span>[`aafter_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_agent)
- <span id="inherited-AgentMiddleware-wrap_tool_call-6"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_tool_call)
- <span id="inherited-AgentMiddleware-awrap_tool_call-7"></span>[`awrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_tool_call)

## 相关指南 {#related-docs}

- [为 Managed Deep Agents 添加自定义中间件](https://docs.langchain.com/langsmith/managed-deep-agents-middleware)
- [容错](https://docs.langchain.com/oss/python/deepagents/fault-tolerance)
- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
