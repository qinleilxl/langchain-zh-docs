---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitMiddleware"
title: "ToolCallLimitMiddleware"
qualifiedName: "langchain.agents.middleware.tool_call_limit.ToolCallLimitMiddleware"
descriptionZh: "统计智能体运行中的工具调用次数，并执行上限限制。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_call_limit.py#L141"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

统计智能体运行中的工具调用次数，并执行上限限制。

此中间件监控工具调用次数，并可在超限时终止或限制执行。支持按会话线程统计（在多次运行之间保留计数）和按单次运行统计（每次调用单独计数）。

## 签名 {#signature}

```python
ToolCallLimitMiddleware(
    *,
    tool_name: str | None = None,
    thread_limit: int | None = None,
    run_limit: int | None = None,
    exit_behavior: ExitBehavior = 'continue',
)
```

## 说明 {#description}

**配置：**

- `exit_behavior`：超出上限时的处理方式
- `'continue'`：阻止超限的工具调用，允许其余执行继续（默认）。
- `'error'`：抛出异常。
- `'end'`：立即停止。为每个超限调用添加一条 `ToolMessage`，为其他被跳过的调用添加说明，并插入一条解释停止原因的 AI 消息。

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="tool_name"></span>`tool_name` | `str \| None` | 否 | 要限制的具体工具名称。设为 `None` 时，上限适用于所有工具。默认值：`None`。 |
| <span id="thread_limit"></span>`thread_limit` | `int \| None` | 否 | 每个会话线程最多允许的工具调用次数。`None` 表示不限制。默认值：`None`。 |
| <span id="run_limit"></span>`run_limit` | `int \| None` | 否 | 每次运行最多允许的工具调用次数。`None` 表示不限制。默认值：`None`。 |
| <span id="exit_behavior"></span>`exit_behavior` | `ExitBehavior` | 否 | 超出上限时的处理方式：`'continue'` 用错误消息阻止超限的工具调用，让其他工具继续执行，由模型决定何时结束；`'error'` 抛出 `ToolCallLimitExceededError`；`'end'` 立即停止，为每个超限调用写入一条 `ToolMessage`，并附一条 AI 消息说明原因。同一条 `AIMessage` 上尚未执行的其他工具调用（例如并行工具调用）也不会执行，而是各自收到一条解释原因的 `ToolMessage`。默认值：`'continue'`。 |

## 继承关系 {#extends}

- `AgentMiddleware[ToolCallLimitState[ResponseT], ContextT, ResponseT]`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    *,
    tool_name: str | None = None,
    thread_limit: int | None = None,
    run_limit: int | None = None,
    exit_behavior: ExitBehavior = 'continue',
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `tool_name` | `str \| None` |
| `thread_limit` | `int \| None` |
| `run_limit` | `int \| None` |
| `exit_behavior` | `ExitBehavior` |

## 示例 {#examples}

<details>
<summary>阻止超限的工具调用，其余执行继续（默认）</summary>

```python
from langchain.agents.middleware.tool_call_limit import ToolCallLimitMiddleware
from langchain.agents import create_agent

# Block exceeded tools but let other tools and model continue
limiter = ToolCallLimitMiddleware(
    thread_limit=20,
    run_limit=10,
    exit_behavior="continue",  # default
)

agent = create_agent("openai:gpt-5.5", middleware=[limiter])
```

</details>

<details>
<summary>达到上限时立即停止</summary>

```python
# End execution immediately with an AI message
limiter = ToolCallLimitMiddleware(run_limit=5, exit_behavior="end")

agent = create_agent("openai:gpt-5.5", middleware=[limiter])
```

</details>

<details>
<summary>超出上限时抛出异常</summary>

```python
# Strict limit with exception handling
limiter = ToolCallLimitMiddleware(
    tool_name="search", thread_limit=5, exit_behavior="error"
)

agent = create_agent("openai:gpt-5.5", middleware=[limiter])

try:
    result = await agent.invoke({"messages": [HumanMessage("Task")]})
except ToolCallLimitExceededError as e:
    print(f"Search limit exceeded: {e}")
```

</details>

## 异常 {#raises}

- `ValueError`：两个上限均为 `None`、`exit_behavior` 无效，或 `run_limit` 大于 `thread_limit` 时抛出。

**说明：** 示例按上游原样保留。其中的 `await agent.invoke(...)` 在实际使用时应改为异步调用 `await agent.ainvoke(...)`，或改用不带 `await` 的同步调用 `agent.invoke(...)`。

## 属性 {#properties}

- <span id="member-state_schema-0"></span>[`state_schema`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitMiddleware/state_schema)：工具调用次数中间件使用的状态模式，为 `ToolCallLimitState`。
- <span id="member-tool_name-1"></span>[`tool_name`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitMiddleware/tool_name)：此中间件要限制的工具名称；设为 `None` 时会对所有工具进行合计。
- <span id="member-thread_limit-2"></span>[`thread_limit`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitMiddleware/thread_limit)：同一会话线程跨多次运行最多允许的工具调用次数；`None` 表示不设上限。
- <span id="member-run_limit-3"></span>[`run_limit`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitMiddleware/run_limit)：一次运行内最多允许的工具调用次数；`None` 表示不设上限。
- <span id="member-exit_behavior-4"></span>[`exit_behavior`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitMiddleware/exit_behavior)：超出工具调用上限时采用的处理方式：继续执行、抛出异常或立即停止。
- <span id="member-name-5"></span>[`name`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitMiddleware/name)：中间件实例的名称。

## 方法 {#methods}

- <span id="member-after_model-0"></span>[`after_model()`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitMiddleware/after_model)：在模型调用后增加工具调用计数并检查是否超限。
- <span id="member-aafter_model-1"></span>[`aafter_model()`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitMiddleware/aafter_model)：在模型调用后异步增加工具调用计数并检查是否超限。

## 继承的成员 {#inherited-members}

### `AgentMiddleware`

- <span id="inherited-AgentMiddleware-tools-0"></span>[`tools`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/tools)
- <span id="inherited-AgentMiddleware-trace_policy-1"></span>[`trace_policy`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/trace_policy)
- <span id="inherited-AgentMiddleware-transformers-2"></span>[`transformers`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/transformers)
- <span id="inherited-AgentMiddleware-before_agent-0"></span>[`before_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_agent)
- <span id="inherited-AgentMiddleware-abefore_agent-1"></span>[`abefore_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_agent)
- <span id="inherited-AgentMiddleware-before_model-2"></span>[`before_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_model)
- <span id="inherited-AgentMiddleware-abefore_model-3"></span>[`abefore_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_model)
- <span id="inherited-AgentMiddleware-wrap_model_call-4"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_model_call)
- <span id="inherited-AgentMiddleware-awrap_model_call-5"></span>[`awrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_model_call)
- <span id="inherited-AgentMiddleware-after_agent-6"></span>[`after_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_agent)
- <span id="inherited-AgentMiddleware-aafter_agent-7"></span>[`aafter_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_agent)
- <span id="inherited-AgentMiddleware-wrap_tool_call-8"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_tool_call)
- <span id="inherited-AgentMiddleware-awrap_tool_call-9"></span>[`awrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_tool_call)

## 相关指南 {#related-docs}

- [容错](https://docs.langchain.com/oss/python/deepagents/fault-tolerance)
- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
- [子图](https://docs.langchain.com/oss/python/langgraph/use-subgraphs)
