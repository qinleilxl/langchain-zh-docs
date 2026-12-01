---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/before_agent"
title: "before_agent"
qualifiedName: "langchain.agents.middleware.types.before_agent"
descriptionZh: "用函数动态创建带有 `before_agent` 钩子的中间件的装饰器。"
version: "1.5.0"
since: "1.5"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L1320"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

用函数动态创建带有 `before_agent` 钩子的中间件的装饰器。

## 签名 {#signature}

```python
def before_agent(
    func: _CallableWithStateAndRuntime[StateT, ContextT] | None = None,
    *,
    state_schema: type[StateT] | None = None,
    tools: list[BaseTool] | None = None,
    can_jump_to: list[JumpTo] | None = None,
    name: str | None = None,
) -> Callable[[_CallableWithStateAndRuntime[StateT, ContextT]], AgentMiddleware[StateT, ContextT]] | AgentMiddleware[StateT, ContextT]:
    ...
```

## 说明 {#description}

被装饰的函数应返回以下任一值：

- `dict[str, Any]`：要合并到智能体状态中的更新。
- `Command`：控制执行流程的命令，例如跳转到其他节点。
- `None`：不更新状态，也不控制执行流程。

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="func"></span>`func` | `_CallableWithStateAndRuntime[StateT, ContextT] \| None` | 否 | 要装饰的函数，必须接受 `state: StateT` 和 `runtime: Runtime[ContextT]`，即状态和运行时上下文。默认值：`None`。 |
| <span id="state_schema"></span>`state_schema` | `type[StateT] \| None` | 否 | 可选的自定义状态模式类型。未指定时使用默认的 `AgentState`。默认值：`None`。 |
| <span id="tools"></span>`tools` | `list[BaseTool] \| None` | 否 | 可选的附加工具列表，由该中间件注册。默认值：`None`。 |
| <span id="can_jump_to"></span>`can_jump_to` | `list[JumpTo] \| None` | 否 | 条件边允许跳转到的目标列表，可省略。有效值为 `'tools'`、`'model'` 和 `'end'`。默认值：`None`。 |
| <span id="name"></span>`name` | `str \| None` | 否 | 生成的中间件类名，可省略。未指定时使用被装饰函数的名称。默认值：`None`。 |

## 返回值 {#returns}

`Callable[[_CallableWithStateAndRuntime[StateT, ContextT]], AgentMiddleware[StateT, ContextT]] | AgentMiddleware[StateT, ContextT]`

直接传入函数时返回 `AgentMiddleware` 实例，否则返回一个用于包装函数的装饰器。

## 示例 {#examples}

<details>
<summary>基本用法</summary>

```python
@before_agent
def log_before_agent(state: AgentState, runtime: Runtime) -> None:
    print(f"Starting agent with {len(state['messages'])} messages")
```

</details>

<details>
<summary>设置有条件的跳转</summary>

```python
@before_agent(can_jump_to=["end"])
def conditional_before_agent(
    state: AgentState, runtime: Runtime
) -> dict[str, Any] | None:
    if some_condition(state):
        return {"jump_to": "end"}
    return None
```

</details>

<details>
<summary>使用自定义状态模式</summary>

如果中间件需要读写默认智能体状态之外的字段，请使用自定义状态模式。

```python
@before_agent(state_schema=MyCustomState)
def custom_before_agent(state: MyCustomState, runtime: Runtime) -> dict[str, Any]:
    return {"custom_field": "initialized_value"}
```

</details>

<details>
<summary>流式发送自定义事件</summary>

智能体运行期间可用 `runtime.stream_writer` 发出自定义事件。以 `stream_mode="custom"` 进行流式传输时可接收这些事件。

```python
from langchain.agents import create_agent
from langchain.agents.middleware import before_agent, AgentState
from langchain.messages import HumanMessage
from langgraph.runtime import Runtime


@before_agent
async def notify_start(state: AgentState, runtime: Runtime) -> None:
    '''Notify user that agent is starting.'''
    runtime.stream_writer(
        {
            "type": "status",
            "message": "Initializing agent session...",
        }
    )
    # Perform prerequisite tasks here
    runtime.stream_writer({"type": "status", "message": "Agent ready!"})


agent = create_agent(
    model="openai:gpt-5.2",
    tools=[...],
    middleware=[notify_start],
)

# Consume with stream_mode="custom" to receive events
async for mode, event in agent.astream(
    {"messages": [HumanMessage("Hello")]},
    stream_mode=["updates", "custom"],
):
    if mode == "custom":
        print(f"Status: {event}")
```

</details>

## 相关指南 {#related-docs}

- [CopilotKit](https://docs.langchain.com/oss/python/langchain/frontend/integrations/copilotkit)
- [防护机制](https://docs.langchain.com/oss/python/langchain/guardrails)
