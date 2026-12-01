---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_error/ToolErrorMiddleware"
title: "ToolErrorMiddleware"
qualifiedName: "langchain.agents.middleware.tool_error.ToolErrorMiddleware"
descriptionZh: "将选定的工具执行异常转换为错误 `ToolMessage`，交给模型。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_error.py#L37"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

将选定的工具执行异常转换为错误 `ToolMessage`，交给模型。

工具执行抛出异常时会调用 `on_error`。返回字符串或内容块列表，会把异常转换成 `ToolMessage(status="error")`；返回 `None` 或不返回值，则原样向上传播异常并终止运行。因此，只有显式返回了内容的异常才会转换为错误消息。其他内部异常不会被序列化后发送给模型或最终用户。

LangGraph 的控制流信号（如中断和发送给父图的命令）始终向上传播，不会传给 `on_error`。

建议返回异常类型名称，避免直接返回原始异常消息，因为其中可能包含敏感信息或内部细节。

必须提供 `on_error` 或 `aon_error` 中的至少一个。异步执行优先使用 `aon_error`，未配置时回退到 `on_error`；同步执行只会调用 `on_error`。只使用异步流程时，可只传入 `aon_error`。如果之后在同步流程中运行此中间件，由于无法等待异步处理程序，运行会抛出异常。

此中间件不会重试。如需重试，请在它的内层使用 `ToolRetryMiddleware`，并为后者设置 `on_failure="error"`，让重试失败的异常传到这里。

此中间件只处理工具实际执行时抛出的异常。参数绑定和校验错误由上游的 `ToolNode` 处理，工具运行前就会被转换成错误 `ToolMessage`，因此不会传给 `on_error`。

## 签名 {#signature}

```python
ToolErrorMiddleware(
    on_error: OnError | None = None,
    *,
    aon_error: AOnError | None = None,
    tools: list[BaseTool | str] | None = None,
)
```

## 说明 {#description}

**示例**

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ToolErrorMiddleware

def on_error(exc: Exception, request: ToolCallRequest) -> str | None:
    if isinstance(exc, ValueError):
        return f"`{request.tool_call['name']}` failed; fix the input and retry."
    return None  # propagate everything else

agent = create_agent(model, tools=[...], middleware=[ToolErrorMiddleware(on_error)])
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="on_error"></span>`on_error` | `OnError \| None` | 否 | 工具执行抛出异常时调用的处理程序。返回字符串（`str`）或内容块列表，会把异常转换成错误 `ToolMessage`；返回 `None` 或不返回值，则重新抛出异常。只需处理你希望转换的异常。处理程序接收异常和工具调用请求（工具名称、参数及调用 ID），同步执行使用它，异步执行也会在未设置 `aon_error` 时使用它。默认值：`None`。 |
| <span id="aon_error"></span>`aon_error` | `AOnError \| None` | 否 | 可选的异步处理程序，用于异步执行。未提供时回退到 `on_error`。默认值：`None`。 |
| <span id="tools"></span>`tools` | `list[BaseTool \| str] \| None` | 否 | 可选的工具或工具名称列表，限定对哪些工具处理异常。为 `None` 时对全部工具生效。默认值：`None`。 |

## 继承关系 {#extends}

- `AgentMiddleware[AgentState[ResponseT], ContextT, ResponseT]`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    on_error: OnError | None = None,
    *,
    aon_error: AOnError | None = None,
    tools: list[BaseTool | str] | None = None,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `on_error` | `OnError \| None` |
| `aon_error` | `AOnError \| None` |
| `tools` | `list[BaseTool \| str] \| None` |

## 异常 {#raises}

- `ValueError`：`on_error` 和 `aon_error` 均未提供时抛出。

**说明：** 上游示例假定调用方已准备 `model`，并已导入 `ToolCallRequest`。示例代码以原样展示。

## 属性 {#properties}

- <span id="member-trace_policy-0"></span>[`trace_policy`](https://reference.langchain.com/python/langchain/agents/middleware/tool_error/ToolErrorMiddleware/trace_policy)：此中间件的追踪策略，使用 `omit_payload` 省略输入载荷。
- <span id="member-on_error-1"></span>[`on_error`](https://reference.langchain.com/python/langchain/agents/middleware/tool_error/ToolErrorMiddleware/on_error)：同步异常处理程序；异步执行中没有专用处理程序时，也会使用它。
- <span id="member-aon_error-2"></span>[`aon_error`](https://reference.langchain.com/python/langchain/agents/middleware/tool_error/ToolErrorMiddleware/aon_error)：可选的异步异常处理程序；未配置时，异步执行会改用 `on_error`。
- <span id="member-tools-3"></span>[`tools`](https://reference.langchain.com/python/langchain/agents/middleware/tool_error/ToolErrorMiddleware/tools)：此中间件不额外注册工具，因此该列表为空。构造参数 `tools` 只限定哪些工具的异常需要处理。

## 方法 {#methods}

- <span id="member-wrap_tool_call-0"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/tool_error/ToolErrorMiddleware/wrap_tool_call)：拦截工具执行，将处理程序选择处理的异常转换为错误消息。
- <span id="member-awrap_tool_call-1"></span>[`awrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/tool_error/ToolErrorMiddleware/awrap_tool_call)：`wrap_tool_call` 的异步版本。

## 继承的成员 {#inherited-members}

### `AgentMiddleware`

- <span id="inherited-AgentMiddleware-state_schema-0"></span>[`state_schema`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/state_schema)
- <span id="inherited-AgentMiddleware-transformers-1"></span>[`transformers`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/transformers)
- <span id="inherited-AgentMiddleware-name-2"></span>[`name`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/name)
- <span id="inherited-AgentMiddleware-before_agent-0"></span>[`before_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_agent)
- <span id="inherited-AgentMiddleware-abefore_agent-1"></span>[`abefore_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_agent)
- <span id="inherited-AgentMiddleware-before_model-2"></span>[`before_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_model)
- <span id="inherited-AgentMiddleware-abefore_model-3"></span>[`abefore_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_model)
- <span id="inherited-AgentMiddleware-after_model-4"></span>[`after_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_model)
- <span id="inherited-AgentMiddleware-aafter_model-5"></span>[`aafter_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_model)
- <span id="inherited-AgentMiddleware-wrap_model_call-6"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_model_call)
- <span id="inherited-AgentMiddleware-awrap_model_call-7"></span>[`awrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_model_call)
- <span id="inherited-AgentMiddleware-after_agent-8"></span>[`after_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_agent)
- <span id="inherited-AgentMiddleware-aafter_agent-9"></span>[`aafter_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_agent)

## 相关指南 {#related-docs}

- [容错](https://docs.langchain.com/oss/python/deepagents/fault-tolerance)
- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
