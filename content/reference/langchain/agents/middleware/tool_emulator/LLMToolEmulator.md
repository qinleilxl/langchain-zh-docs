---
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_emulator/LLMToolEmulator"
title: "LLMToolEmulator"
kind: "class"
descriptionZh: "用大语言模型模拟指定工具的执行结果，而不实际调用这些工具。"
qualifiedName: "langchain.agents.middleware.tool_emulator.LLMToolEmulator"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_emulator.py#L27"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

用大语言模型模拟指定工具的执行结果，而不实际调用这些工具。

此中间件适合在测试中有选择地模拟工具。默认情况下（`tools=None`），它会模拟所有工具。也可以传入工具名称或 `BaseTool` 实例的列表，指定要模拟的工具。

## 签名 {#signature}

```python
LLMToolEmulator(
    self,
    *,
    tools: list[str | BaseTool] | None = None,
    model: str | BaseChatModel | None = None,
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="tools"></span>`tools` | `list[str \| BaseTool] \| None` | 否 | 要模拟的工具名称（`str`）或 `BaseTool` 实例列表。传入 `None` 会模拟所有工具；传入空列表则不模拟任何工具。 默认值：`None`。 |
| <span id="model"></span>`model` | `str \| BaseChatModel \| None` | 否 | 用于模拟工具的模型。可以传入模型标识字符串或 `BaseChatModel` 实例。未指定时会使用 `'anthropic:claude-sonnet-4-5-20250929'`，需要安装 `langchain-anthropic`。请留意下文的弃用说明。 默认值：`None`。 |

> [!WARNING]
> 依赖隐式默认模型的用法已弃用，后续版本将移除该默认值。因为即使未指定模型，此中间件也会因此依赖 `langchain-anthropic`。请显式传入 `model`。

## 继承关系 {#extends}

- [`AgentMiddleware[AgentState[Any], ContextT]`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)
- `Generic[ContextT]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    *,
    tools: list[str | BaseTool] | None = None,
    model: str | BaseChatModel | None = None,
) -> None:
    ...
```


## 属性 {#properties}

- <span id="member-emulate_all-0"></span>`emulate_all`：是否模拟所有工具。
- <span id="member-tools_to_emulate-1"></span>`tools_to_emulate`：要模拟的工具名称集合。
- <span id="member-model-2"></span>`model`：生成模拟结果的聊天模型实例。

## 方法 {#methods}

- <span id="member-wrap_tool_call-0"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/tool_emulator/LLMToolEmulator/wrap_tool_call)：如果工具需要模拟，则用模型生成结果并返回 `ToolMessage`；否则交给 `handler` 正常执行。
- <span id="member-awrap_tool_call-1"></span>[`awrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/tool_emulator/LLMToolEmulator/awrap_tool_call)：`wrap_tool_call()` 的异步版本。按配置模拟工具调用，或交给异步 `handler` 正常执行。

## 继承的成员 {#inherited-members}

### `AgentMiddleware`

- <span id="inherited-AgentMiddleware-state_schema-0"></span>[`state_schema`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/state_schema)：传给中间件节点的状态模式。
- <span id="inherited-AgentMiddleware-tools-1"></span>[`tools`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/tools)：中间件额外注册的工具。
- <span id="inherited-AgentMiddleware-trace_policy-2"></span>[`trace_policy`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/trace_policy)：此中间件钩子的可选追踪策略。
- <span id="inherited-AgentMiddleware-transformers-3"></span>[`transformers`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/transformers)：中间件注册的流转换器工厂。
- <span id="inherited-AgentMiddleware-name-4"></span>[`name`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/name)：此中间件实例的名称。
- <span id="inherited-AgentMiddleware-before_agent-0"></span>[`before_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_agent)：智能体开始运行前执行的逻辑。
- <span id="inherited-AgentMiddleware-abefore_agent-1"></span>[`abefore_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_agent)：智能体开始运行前异步执行的逻辑。
- <span id="inherited-AgentMiddleware-before_model-2"></span>[`before_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_model)：调用模型前执行的逻辑。
- <span id="inherited-AgentMiddleware-abefore_model-3"></span>[`abefore_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_model)：调用模型前异步执行的逻辑。
- <span id="inherited-AgentMiddleware-after_model-4"></span>[`after_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_model)：模型调用后执行的逻辑。
- <span id="inherited-AgentMiddleware-aafter_model-5"></span>[`aafter_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_model)：模型调用后异步执行的逻辑。
- <span id="inherited-AgentMiddleware-wrap_model_call-6"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_model_call)：拦截模型调用，可用于重试、缓存或修改请求。
- <span id="inherited-AgentMiddleware-awrap_model_call-7"></span>[`awrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_model_call)：异步拦截模型调用，可用于重试、缓存或修改请求。
- <span id="inherited-AgentMiddleware-after_agent-8"></span>[`after_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_agent)：智能体完成运行后执行的逻辑。
- <span id="inherited-AgentMiddleware-aafter_agent-9"></span>[`aafter_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_agent)：智能体完成运行后异步执行的逻辑。

## 示例 {#examples}

### 模拟所有工具（默认行为）

```python
from langchain.agents.middleware import LLMToolEmulator

middleware = LLMToolEmulator()

agent = create_agent(
    model="openai:gpt-5.5",
    tools=[get_weather, get_user_location, calculator],
    middleware=[middleware],
)
```

### 按名称指定要模拟的工具

```python
middleware = LLMToolEmulator(tools=["get_weather", "get_user_location"])
```

### 指定用于模拟的模型

```python
middleware = LLMToolEmulator(
    tools=["get_weather"], model="anthropic:claude-sonnet-4-5-20250929"
)
```

### 传入工具实例来指定要模拟的工具

```python
middleware = LLMToolEmulator(tools=[get_weather, get_user_location])
```

第一个示例保留上游的默认调用写法；编写新代码时请按弃用说明显式指定 `model`。


## 相关指南 {#related-docs}

- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
