---
source: https://reference.langchain.com/python/langchain/agents/middleware/types/before_model
title: before_model
kind: function
descriptionZh: 把函数转换成中间件，在智能体每次调用模型前运行。
qualifiedName: langchain.agents.middleware.types.before_model
version: 1.5.0
codeSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L954
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

## 签名 {#signature}

```python
before_model(
    func: _CallableWithStateAndRuntime[StateT, ContextT] | None = None,
    *,
    state_schema: type[StateT] | None = None,
    tools: list[BaseTool] | None = None,
    can_jump_to: list[JumpTo] | None = None,
    name: str | None = None,
) -> (
    Callable[[_CallableWithStateAndRuntime[StateT, ContextT]], AgentMiddleware[StateT, ContextT]]
    | AgentMiddleware[StateT, ContextT]
)
```

## 参数 {#parameters}

### `func` {#func}

默认 `None`。要包装的函数接收 `state: StateT`、`runtime: Runtime[ContextT]`；可以写同步或异步钩子。

### `state_schema` {#state_schema}

默认 `None`，即使用 [`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)。需要额外字段时指定自定义状态类型。

### `tools` {#tools}

默认 `None`。用于随中间件注册的额外工具。

### `can_jump_to` {#can_jump_to}

默认 `None`。声明允许跳转的条件边目标，可选 `"tools"`、`"model"`、`"end"`。

### `name` {#name}

默认 `None`，即用被装饰的函数名为生成的中间件命名。

## 返回值 {#returns}

直接传 `func` 时返回 [`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)。不传则返回等待包装函数的装饰器。

被包装的钩子可以返回 `dict[str, Any]`（合入状态的更新）、`Command`（路由或其他图控制）或 `None`（不改变状态与流程）。

## 示例 {#examples}

```python
from langchain.agents import AgentState, create_agent
from langchain.agents.middleware import before_model
from langgraph.runtime import Runtime

@before_model
def status_update(state: AgentState, runtime: Runtime) -> None:
    runtime.stream_writer({"status": "正在请求模型", "messages": len(state["messages"])})

agent = create_agent("openai:gpt-5.5", middleware=[status_update])
```

用 `stream_mode="custom"` 可接收这个钩子发送的事件。
