---
source: https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentMiddleware
title: AsyncSubAgentMiddleware
kind: class
descriptionZh: 启动、监控和更新远端异步子智能体任务。
status: translated
qualifiedName: deepagents.middleware.async_subagents.AsyncSubAgentMiddleware
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/async_subagents.py#L1543
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

用于远端 Agent Protocol 服务器上的异步子智能体的中间件。

它添加启动、监控和更新远端后台任务的工具。与同步的 `SubAgentMiddleware` 不同，异步子智能体会立即返回任务 ID，因此主智能体可以继续工作，无需等待子任务结束。

支持所有兼容 Agent Protocol 的服务器，包括托管的 LangGraph Platform 和自托管服务（如实现该协议的 FastAPI 服务器）。

任务 ID 保存在智能体状态的 `async_tasks` 中，即使对话上下文被压缩或移出，也仍然可以通过代码访问它们。

> **Beta 功能：** 在 Agent Server 上，异步子任务完成、失败或等待用户时，系统会通知主智能体。如果主智能体仍在运行，会在每次模型调用前和最终答复后通知；如果主智能体已经空闲，而同一部署中的 Deep Agents 子任务结束，会通过新的一次运行通知。此功能要求走异步路径 `ainvoke`（Agent Server 使用这一入口）；同步调用 `invoke` 时只有工具可用。这一行为可能变化。

## 签名 {#signature}

```python
AsyncSubAgentMiddleware(
    self,
    *,
    async_subagents: list[AsyncSubAgent],
    system_prompt: str | None = None,
)
```

## 说明和示例 {#description}

**示例：**

```python
from deepagents.middleware.async_subagents import AsyncSubAgentMiddleware

middleware = AsyncSubAgentMiddleware(
    async_subagents=[
        {
            "name": "researcher",
            "description": "Research agent for deep analysis",
            "url": "https://my-deployment.langsmith.dev",
            "graph_id": "research_agent",
        }
    ],
)
```

## 参数 {#parameters}

### `async_subagents` {#async_subagents}

类型：`list[AsyncSubAgent]`。必填。

异步子智能体配置列表。每项必须包含 `name`、`description` 和 `graph_id`。`url` 可选；省略时通过 ASGI 传输连接本地服务。

### `system_prompt` {#system_prompt}

类型：`str | None`。可选。默认值：`None`。

追加到主智能体系统提示词中的说明，告诉它如何使用异步子智能体工具。

## 继承 {#extends}

- `AgentMiddleware[Any, ContextT, ResponseT]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    *,
    async_subagents: list[AsyncSubAgent],
    system_prompt: str | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `async_subagents` | `list[AsyncSubAgent]` |
| `system_prompt` | `str \| None` |

## 属性 {#properties}

- <span id="member-trace_policy-0"></span>[`trace_policy`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentMiddleware/trace_policy)：默认从追踪记录中省略钩子输入。可通过 `TracePolicy` 覆盖。
- <span id="member-state_schema-1"></span>[`state_schema: AsyncSubAgentState`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentMiddleware/state_schema)
- <span id="member-tools-2"></span>[`tools`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentMiddleware/tools)
- <span id="member-system_prompt-3"></span>[`system_prompt: str | None`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentMiddleware/system_prompt)

## 方法 {#methods}

- <span id="member-before_agent-0"></span>[`before_agent()`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentMiddleware/before_agent)
- <span id="member-abefore_agent-1"></span>[`abefore_agent()`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentMiddleware/abefore_agent)
- <span id="member-before_model-2"></span>[`before_model()`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentMiddleware/before_model)
- <span id="member-abefore_model-3"></span>[`abefore_model()`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentMiddleware/abefore_model)
- <span id="member-after_model-4"></span>[`after_model()`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentMiddleware/after_model)
- <span id="member-aafter_model-5"></span>[`aafter_model()`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentMiddleware/aafter_model)
- <span id="member-wrap_model_call-6"></span>[`wrap_model_call()`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentMiddleware/wrap_model_call)
- <span id="member-awrap_model_call-7"></span>[`awrap_model_call()`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentMiddleware/awrap_model_call)
