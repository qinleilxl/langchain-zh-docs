---
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_selection/LLMToolSelectorMiddleware"
title: "LLMToolSelectorMiddleware"
kind: "class"
descriptionZh: "在调用主模型前，先用大语言模型筛选相关工具。"
qualifiedName: "langchain.agents.middleware.tool_selection.LLMToolSelectorMiddleware"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_selection.py#L121"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

在调用主模型前，先用大语言模型筛选相关工具。

智能体可以使用的工具很多时，此中间件只保留与用户请求最相关的工具。这样既能减少 token 用量，也能让主模型专注于当前任务所需的工具。

## 签名 {#signature}

```python
LLMToolSelectorMiddleware(
    self,
    *,
    model: str | BaseChatModel | None = None,
    system_prompt: str = DEFAULT_SYSTEM_PROMPT,
    max_tools: int | None = None,
    always_include: list[str] | None = None,
    max_retries: int = 1,
    on_parsing_failure: OnParsingFailure = 'error',
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="model"></span>`model` | `str \| BaseChatModel \| None` | 否 | 负责筛选工具的模型。可以传入模型标识字符串或 `BaseChatModel` 实例；不传时使用智能体的主模型。 默认值：`None`。 |
| <span id="system_prompt"></span>`system_prompt` | `str` | 否 | 提供给筛选模型的系统提示词。 默认值：`DEFAULT_SYSTEM_PROMPT`。 |
| <span id="max_tools"></span>`max_tools` | `int \| None` | 否 | 筛选模型最多可选的工具数。模型选中的工具超过上限时，只保留前 `max_tools` 个；不指定则不设上限。 默认值：`None`。 |
| <span id="always_include"></span>`always_include` | `list[str] \| None` | 否 | 始终包含的工具名称，不论筛选模型是否选中。这些工具不计入 `max_tools` 上限。 默认值：`None`。 |
| <span id="max_retries"></span>`max_retries` | `int` | 否 | 筛选模型的响应格式不符时，首次调用之后最多重试的次数。有效响应必须是包含 `tools` 列表的字典。取值必须大于或等于 `0`。 默认值：`1`。 |
| <span id="on_parsing_failure"></span>`on_parsing_failure` | `OnParsingFailure` | 否 | 重试达到 `max_retries` 上限，响应格式仍然不符时采取的处理方式。各选项见下文。 默认值：`'error'`。 |

`on_parsing_failure` 支持以下值：

- `'error'`（默认）：抛出 `ValueError`。
- `'none'`：不选中任何工具。
- `'all'`：选中所有可用工具。
- `list[str]`：指定要回退使用的工具名称列表。
- 可调用对象：接收最后一次格式不符的响应，并返回要使用的工具名称。

回退时选中的工具不受 `max_tools` 限制，因为它们是明确指定的回退结果，并非筛选模型直接给出的结果。配置为始终包含的工具仍会保留。

## 异常 {#raises}

- `ValueError`：`max_retries` 小于 `0`。

## 继承关系 {#extends}

- [`AgentMiddleware[AgentState[ResponseT], ContextT, ResponseT]`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    *,
    model: str | BaseChatModel | None = None,
    system_prompt: str = DEFAULT_SYSTEM_PROMPT,
    max_tools: int | None = None,
    always_include: list[str] | None = None,
    max_retries: int = 1,
    on_parsing_failure: OnParsingFailure = 'error',
) -> None:
    ...
```


## 属性 {#properties}

- <span id="member-system_prompt-0"></span>`system_prompt`：用于筛选工具的系统提示词。
- <span id="member-max_tools-1"></span>`max_tools`：筛选模型选中的工具数上限。
- <span id="member-always_include-2"></span>`always_include`：每次调用主模型时始终包含的工具名称集合。
- <span id="member-max_retries-3"></span>`max_retries`：筛选模型返回格式不符的响应后，允许重试的次数上限。
- <span id="member-on_parsing_failure-4"></span>`on_parsing_failure`：重试用尽后，响应格式仍不符时采用的处理方式。
- <span id="member-model-5"></span>`model`：用于筛选工具的聊天模型实例；未设置时为 `None`，改用主模型。

## 方法 {#methods}

- <span id="member-wrap_model_call-0"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/tool_selection/LLMToolSelectorMiddleware/wrap_model_call)：根据筛选模型的结果过滤工具，再通过 `handler` 调用主模型。
- <span id="member-awrap_model_call-1"></span>[`awrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/tool_selection/LLMToolSelectorMiddleware/awrap_model_call)：异步筛选工具，再通过 `handler` 调用主模型。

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
- <span id="inherited-AgentMiddleware-after_agent-6"></span>[`after_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_agent)：智能体完成运行后执行的逻辑。
- <span id="inherited-AgentMiddleware-aafter_agent-7"></span>[`aafter_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_agent)：智能体完成运行后异步执行的逻辑。
- <span id="inherited-AgentMiddleware-wrap_tool_call-8"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_tool_call)：拦截工具执行，可用于重试、监控或修改调用。
- <span id="inherited-AgentMiddleware-awrap_tool_call-9"></span>[`awrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_tool_call)：异步拦截工具执行，可用于重试、监控或修改调用。

## 示例 {#examples}

### 最多选三个工具

```python
from langchain.agents.middleware import LLMToolSelectorMiddleware

middleware = LLMToolSelectorMiddleware(max_tools=3)

agent = create_agent(
    model="openai:gpt-5.5",
    tools=[tool1, tool2, tool3, tool4, tool5],
    middleware=[middleware],
)
```

### 用较小的模型筛选工具

```python
middleware = LLMToolSelectorMiddleware(model="openai:gpt-5.4-mini", max_tools=2)
```


## 相关指南 {#related-docs}

- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
