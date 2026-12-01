---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/after_model"
title: "after_model"
qualifiedName: "langchain.agents.middleware.types.after_model"
descriptionZh: "用函数动态创建带有 `after_model` 钩子的中间件的装饰器。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L1143"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

用函数动态创建带有 `after_model` 钩子的中间件的装饰器。

## 签名 {#signature}

```python
def after_model(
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
<summary>基本用法：记录模型响应</summary>

```python
@after_model
def log_latest_message(state: AgentState, runtime: Runtime) -> None:
    print(state["messages"][-1].content)
```

</details>

<details>
<summary>使用自定义状态模式</summary>

如果中间件需要读写默认智能体状态之外的字段，请使用自定义状态模式。

```python
@after_model(state_schema=MyCustomState, name="MyAfterModelMiddleware")
def custom_after_model(state: MyCustomState, runtime: Runtime) -> dict[str, Any]:
    return {"custom_field": "updated_after_model"}
```

</details>

<details>
<summary>模型调用后流式发送自定义事件</summary>

模型响应后可用 `runtime.stream_writer` 发出自定义事件。以 `stream_mode="custom"` 进行流式传输时可接收这些事件。

```python
@after_model
async def notify_model_response(state: AgentState, runtime: Runtime) -> None:
    '''Notify user after model has responded.'''
    last_message = state["messages"][-1]
    has_tool_calls = hasattr(last_message, "tool_calls") and last_message.tool_calls
    runtime.stream_writer(
        {
            "type": "status",
            "message": "Using tools..." if has_tool_calls else "Response ready!",
        }
    )
```

</details>

## 相关指南 {#related-docs}

- [自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom)
- [运行时](https://docs.langchain.com/oss/python/langchain/runtime)
- [短期记忆](https://docs.langchain.com/oss/python/langchain/short-term-memory)
