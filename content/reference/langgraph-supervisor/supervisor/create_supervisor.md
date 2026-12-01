---
source: https://reference.langchain.com/python/langgraph-supervisor/supervisor/create_supervisor
title: create_supervisor
kind: function
descriptionZh: 构建由监管智能体协调的多智能体工作流。
qualifiedName: langgraph_supervisor.supervisor.create_supervisor
version: 0.0.31
codeSource: https://github.com/langchain-ai/langgraph-supervisor-py/blob/69c808c071e0a420255155c0ef383962b4872003/langgraph_supervisor/supervisor.py#L211
status: translated
licenseSource: https://github.com/langchain-ai/langgraph-supervisor-py/blob/69c808c071e0a420255155c0ef383962b4872003/LICENSE
---

创建一个多智能体监管者。

## 签名 {#signature}

```python
create_supervisor(
    agents: list[Pregel],
    *,
    model: LanguageModelLike,
    tools: list[BaseTool | Callable] | ToolNode | None = None,
    prompt: Prompt | None = None,
    response_format: Optional[Union[StructuredResponseSchema, tuple[str, StructuredResponseSchema]]] = None,
    pre_model_hook: Optional[RunnableLike] = None,
    post_model_hook: Optional[RunnableLike] = None,
    parallel_tool_calls: bool = False,
    state_schema: StateSchemaType | None = None,
    context_schema: Type[Any] | None = None,
    output_mode: OutputMode = 'last_message',
    add_handoff_messages: bool = True,
    handoff_tool_prefix: Optional[str] = None,
    add_handoff_back_messages: Optional[bool] = None,
    supervisor_name: str = 'supervisor',
    include_agent_name: AgentNameMode | None = None,
    deprecated_kwargs: Unpack[DeprecatedKwargs] = {},
) -> StateGraph
```

## 说明 {#description}

**示例：**

```python
from langchain_openai import ChatOpenAI

from langgraph_supervisor import create_supervisor
from langgraph.prebuilt import create_react_agent

# Create specialized agents

def add(a: float, b: float) -> float:
    '''Add two numbers.'''
    return a + b

def web_search(query: str) -> str:
    '''Search the web for information.'''
    return 'Here are the headcounts for each of the FAANG companies in 2024...'

math_agent = create_react_agent(
    model="openai:gpt-4o",
    tools=[add],
    name="math_expert",
)

research_agent = create_react_agent(
    model="openai:gpt-4o",
    tools=[web_search],
    name="research_expert",
)

# Create supervisor workflow
workflow = create_supervisor(
    [research_agent, math_agent],
    model=ChatOpenAI(model="gpt-4o"),
)

# Compile and run
app = workflow.compile()
result = app.invoke({
    "messages": [
        {
            "role": "user",
            "content": "what's the combined headcount of the FAANG companies in 2024?"
        }
    ]
})
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `agents` | `list[Pregel]` | 是 | 要管理的智能体列表。每个智能体可以是 LangGraph 的 [`CompiledStateGraph`](https://reference.langchain.com/python/langgraph/graph/state/CompiledStateGraph)、函数式 API 工作流，或者其他 [`Pregel`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel) 对象。 |
| `model` | `LanguageModelLike` | 是 | 监管智能体使用的语言模型。 |
| `tools` | `list[BaseTool \| Callable] \| ToolNode \| None` | 否 | 监管智能体使用的工具（默认值：`None`）。 |
| `prompt` | `Prompt \| None` | 否 | 监管智能体使用的可选提示词。`str` 会先转换为 `SystemMessage`，然后插入 `state["messages"]` 的消息列表开头；`SystemMessage` 会直接插入开头。`Callable` 或 `Runnable` 会接收完整图状态，并把输出交给语言模型（默认值：`None`）。 |
| `response_format` | `Optional[Union[StructuredResponseSchema, tuple[str, StructuredResponseSchema]]]` | 否 | 最终输出的可选结构。提供时，输出将按该结构整理，并放入状态的 `'structured_response'` 键；未提供则输出状态不含该键。可传 OpenAI 函数或工具结构、JSON Schema、`TypedDict` 类、Pydantic 类，也可传 `(prompt, schema)` 元组，其中 `schema` 可为上述任意一种，`prompt` 会与生成结构化响应的模型一起使用。**使用条件：**模型必须支持 `.with_structured_output`，且状态结构必须包含 `structured_response`。可以使用预构建的 `langgraph.prebuilt.chat_agent_executor.AgentStateWithStructuredResponse`（默认值：`None`）。 |
| `pre_model_hook` | `Optional[RunnableLike]` | 否 | 可选：加在监管智能体的 LLM 调用节点之前，适合裁剪或总结过长的消息历史。该钩子须为可调用对象或可运行对象，接收当前图状态并返回更新。必须提供 `messages` 或 `llm_input_messages` 中至少一项，作为 `agent` 节点的输入；其他键会写入图状态。若返回 `messages`，请按下方示例覆盖该键（默认值：`None`）。 |
| `post_model_hook` | `Optional[RunnableLike]` | 否 | 可选：加在监管智能体的 LLM 调用节点之后，适合人工审查、护栏控制、验证或其他后处理。该钩子须为可调用对象或可运行对象，接收当前图状态并返回更新（默认值：`None`）。 |
| `parallel_tool_calls` | `bool` | 否 | 是否允许监管智能体的语言模型并行调用工具，用来控制能否同时委派给多个智能体。`True` 启用，`False` 禁用。目前仅 OpenAI 和 Anthropic 模型支持此选项。使用其他提供商时，请在系统提示词中明确说明怎样调用工具（默认值：`False`）。 |
| `state_schema` | `StateSchemaType \| None` | 否 | 监管图使用的状态结构（默认值：`None`）。 |
| `context_schema` | `Type[Any] \| None` | 否 | 要传给工作流的上下文对象结构（默认值：`None`）。 |
| `output_mode` | `OutputMode` | 否 | 在多智能体工作流中，将受管智能体的输出写入消息历史的方式。`full_history` 追加该智能体的完整消息历史，`last_message` 只追加最后一条消息（默认值：`'last_message'`）。 |
| `add_handoff_messages` | `bool` | 否 | 委派发生时，是否向消息历史追加一对 `(AIMessage, ToolMessage)`（默认值：`True`）。 |
| `handoff_tool_prefix` | `Optional[str]` | 否 | 委派工具的可选名称前缀，例如 `'delegate_to_'` 或 `'transfer_to_'`。提供时，委派工具名为 `handoff_tool_prefix_agent_name`；未提供时使用 `transfer_to_agent_name`（默认值：`None`）。 |
| `add_handoff_back_messages` | `Optional[bool]` | 否 | 控制权交回监管智能体时，是否向消息历史追加一对 `(AIMessage, ToolMessage)`，以记录这次交接（默认值：`None`）。 |
| `supervisor_name` | `str` | 否 | 监管节点的名称（默认值：`'supervisor'`）。 |
| `include_agent_name` | `AgentNameMode \| None` | 否 | 指定如何向监管智能体的底层 LLM 提供智能体名称。`None` 依赖语言模型提供商读取 AI 消息的 `name` 属性，目前只有 OpenAI 支持。`'inline'` 则用类似 XML 的标签把名称写进消息内容，例如将 `"How can I help you"` 转为 `"<name>agent_name</name><content>How can I help you?</content>"`（默认值：`None`）。 |

## 模型调用前的状态更新 {#pre-model-hook}
以下是 `pre_model_hook` 返回状态更新的形式。
```python
# At least one of `messages` or `llm_input_messages` MUST be provided
{
    # If provided, will UPDATE the `messages` in the state
    "messages": [RemoveMessage(id=REMOVE_ALL_MESSAGES), ...],
    # If provided, will be used as the input to the LLM,
    # and will NOT UPDATE `messages` in the state
    "llm_input_messages": [...],
    # Any other state keys that need to be propagated
    ...
}
```
如果返回 `messages`，用下列形式覆盖它。
```python
{
    "messages": [RemoveMessage(id=REMOVE_ALL_MESSAGES), *new_messages]
    ...
}
```
