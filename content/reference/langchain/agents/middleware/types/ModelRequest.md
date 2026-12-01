---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest"
title: "ModelRequest"
qualifiedName: "langchain.agents.middleware.types.ModelRequest"
descriptionZh: "智能体发起模型调用时使用的请求信息。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L89"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

智能体发起模型调用时使用的请求信息。

## 签名 {#signature}

```python
ModelRequest(
    *,
    model: BaseChatModel,
    messages: list[AnyMessage],
    system_message: SystemMessage | None = None,
    system_prompt: str | None = None,
    tool_choice: Any | None = None,
    tools: list[BaseTool | dict[str, Any]] | None = None,
    response_format: ResponseFormat[Any] | None = None,
    state: AgentState[Any] | None = None,
    runtime: Runtime[ContextT] | None = None,
    model_settings: dict[str, Any] | None = None,
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="model"></span>`model` | `BaseChatModel` | 是 | 要使用的聊天模型。 |
| <span id="messages"></span>`messages` | `list[AnyMessage]` | 是 | 消息列表，不包含系统消息。 |
| <span id="tool_choice"></span>`tool_choice` | `Any \| None` | 否 | 工具选择配置。默认值：`None`。 |
| <span id="tools"></span>`tools` | `list[BaseTool \| dict[str, Any]] \| None` | 否 | 可用工具列表。默认值：`None`。 |
| <span id="response_format"></span>`response_format` | `ResponseFormat[Any] \| None` | 否 | 响应格式定义。默认值：`None`。 |
| <span id="state"></span>`state` | `AgentState[Any] \| None` | 否 | 智能体状态。默认值：`None`。 |
| <span id="runtime"></span>`runtime` | `Runtime[ContextT] \| None` | 否 | 运行时上下文。默认值：`None`。 |
| <span id="model_settings"></span>`model_settings` | `dict[str, Any] \| None` | 否 | 附加的模型设置。默认值：`None`。 |
| <span id="system_message"></span>`system_message` | `SystemMessage \| None` | 否 | 系统消息实例（推荐）。默认值：`None`。 |
| <span id="system_prompt"></span>`system_prompt` | `str \| None` | 否 | 系统提示词字符串，已弃用，会转换为 `SystemMessage`。默认值：`None`。 |

## 继承关系 {#extends}

- `Generic[ContextT]`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    *,
    model: BaseChatModel,
    messages: list[AnyMessage],
    system_message: SystemMessage | None = None,
    system_prompt: str | None = None,
    tool_choice: Any | None = None,
    tools: list[BaseTool | dict[str, Any]] | None = None,
    response_format: ResponseFormat[Any] | None = None,
    state: AgentState[Any] | None = None,
    runtime: Runtime[ContextT] | None = None,
    model_settings: dict[str, Any] | None = None,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `model` | `BaseChatModel` |
| `messages` | `list[AnyMessage]` |
| `system_message` | `SystemMessage \| None` |
| `system_prompt` | `str \| None` |
| `tool_choice` | `Any \| None` |
| `tools` | `list[BaseTool \| dict[str, Any]] \| None` |
| `response_format` | `ResponseFormat[Any] \| None` |
| `state` | `AgentState[Any] \| None` |
| `runtime` | `Runtime[ContextT] \| None` |
| `model_settings` | `dict[str, Any] \| None` |

## 类型参数 {#type-parameters}

- `ContextT`：运行时上下文的类型。

未指定时默认为 `None`。

## 异常 {#raises}

- `ValueError`：同时提供 `system_prompt` 和 `system_message` 时抛出。

**说明：** 直接给实例属性赋值已弃用。需要修改请求时，请使用 [`override()`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest/override) 创建新实例。

## 属性 {#properties}

- <span id="member-model-0"></span>[`model`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest/model)：本次模型请求使用的 `BaseChatModel` 实例。换用其他模型时，通过 `override(model=...)` 创建新请求。
- <span id="member-messages-1"></span>[`messages`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest/messages)：提供给聊天模型的消息列表。系统消息通过 `system_message` 单独保存，不包含在此列表中。
- <span id="member-system_message-2"></span>[`system_message`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest/system_message)：本次调用使用的系统消息，未指定时为 `None`。这是已弃用 `system_prompt` 字符串接口的推荐替代方式。
- <span id="member-tool_choice-3"></span>[`tool_choice`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest/tool_choice)：指定本次请求的工具选择配置。调用方不指定时为 `None`。
- <span id="member-tools-4"></span>[`tools`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest/tools)：本次模型请求可用的工具，支持 `BaseTool` 实例和字典表示。构造时未提供该值，则使用新的空列表。
- <span id="member-response_format-5"></span>[`response_format`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest/response_format)：控制本次请求如何生成结构化输出。可以是具体的 `ResponseFormat[Any]`，也可以是 `None`。
- <span id="member-state-6"></span>[`state`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest/state)：本次模型调用所见的智能体状态。构造时未提供状态，则初始化为 `{"messages": []}`。
- <span id="member-runtime-7"></span>[`runtime`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest/runtime)：本次请求的 LangGraph `Runtime[ContextT]` 对象，为中间件提供运行时上下文。构造时可不传入，此时为 `None`。
- <span id="member-model_settings-8"></span>[`model_settings`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest/model_settings)：传给模型的附加设置字典。构造时未提供该值，则使用新的空字典。
- <span id="member-system_prompt-9"></span>[`system_prompt`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest/system_prompt)：从 `system_message` 获取系统提示词文本。

## 方法 {#methods}

- <span id="member-override-0"></span>[`override()`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest/override)：用指定覆盖项创建新请求。

## 相关指南 {#related-docs}

- [使用按需技能构建 SQL 助手](https://docs.langchain.com/oss/python/langchain/multi-agent/skills-sql-assistant)
- [使用任务交接构建客户支持应用](https://docs.langchain.com/oss/python/langchain/multi-agent/handoffs-customer-support)
- [自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom)
- [任务交接](https://docs.langchain.com/oss/python/langchain/multi-agent/handoffs)
- [模型](https://docs.langchain.com/oss/python/langchain/models)
