---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/after_agent"
title: "after_agent"
qualifiedName: "langchain.agents.middleware.types.after_agent"
descriptionZh: "用函数动态创建带有 `after_agent` 钩子的中间件的装饰器。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L1532"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

用函数动态创建带有 `after_agent` 钩子的中间件的装饰器。

对应的异步版本是 `aafter_agent`。

## 签名 {#signature}

```python
def after_agent(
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

直接传入函数时返回 `AgentMiddleware` 实例，否则返回可用于函数的装饰器。

## 示例 {#examples}

<details>
<summary>基本用法：记录智能体运行完成</summary>

```python
@after_agent
def log_completion(state: AgentState, runtime: Runtime) -> None:
    print(f"Agent completed with {len(state['messages'])} messages")
```

</details>

<details>
<summary>使用自定义状态模式</summary>

如果中间件需要读写默认智能体状态之外的字段，请使用自定义状态模式。

```python
@after_agent(state_schema=MyCustomState, name="MyAfterAgentMiddleware")
def custom_after_agent(state: MyCustomState, runtime: Runtime) -> dict[str, Any]:
    return {"custom_field": "finalized_value"}
```

</details>

<details>
<summary>运行完成时流式发送自定义事件</summary>

智能体运行结束时可用 `runtime.stream_writer` 发出自定义事件。以 `stream_mode="custom"` 进行流式传输时可接收这些事件。

```python
@after_agent
async def notify_completion(state: AgentState, runtime: Runtime) -> None:
    '''Notify user that agent has completed.'''
    runtime.stream_writer(
        {
            "type": "status",
            "message": "Agent execution complete!",
            "total_messages": len(state["messages"]),
        }
    )
```

</details>

## 相关指南 {#related-docs}

- [防护机制](https://docs.langchain.com/oss/python/langchain/guardrails)
- [流式传输](https://docs.langchain.com/oss/python/langchain/streaming)
