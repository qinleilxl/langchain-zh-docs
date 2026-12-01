---
source: "https://reference.langchain.com/python/langchain/agents/factory/create_agent"
title: "create_agent"
kind: "function"
descriptionZh: "创建一个循环调用工具的智能体图，直到满足停止条件。"
qualifiedName: "langchain.agents.factory.create_agent"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/factory.py#L895"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

创建一个循环调用工具的智能体图，直到满足停止条件。

## 签名 {#signature}

```python
create_agent(
    model: str | BaseChatModel,
    tools: Sequence[BaseTool | Callable[..., Any] | dict[str, Any]] | None = None,
    *,
    system_prompt: str | SystemMessage | None = None,
    middleware: Sequence[AgentMiddleware[StateT_co, ContextT]] = (),
    response_format: ResponseFormat[ResponseT] | type[ResponseT] | dict[str, Any] | None = None,
    state_schema: type[AgentState[ResponseT]] | None = None,
    context_schema: type[ContextT] | None = None,
    checkpointer: Checkpointer | None = None,
    store: BaseStore | None = None,
    interrupt_before: list[str] | None = None,
    interrupt_after: list[str] | None = None,
    debug: bool = False,
    name: str | None = None,
    cache: BaseCache[Any] | None = None,
    transformers: Sequence[TransformerFactory] | None = None,
) -> CompiledStateGraph[AgentState[ResponseT], ContextT, InputAgentState, OutputAgentState[ResponseT]]
```

用法详见[智能体指南](/docs/agents/)。

## 工作方式 {#description}

模型节点先加入系统提示词，再把消息列表传给语言模型。若返回的 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 包含 `tool_calls`，工具节点会执行相应的工具调用，并把结果以 [`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage) 加入消息列表。随后模型节点再次调用模型。该过程会一直重复，直到响应不再包含 `tool_calls`。最后，智能体返回完整的消息列表。

## 示例 {#examples}

示例工具返回的是演示文本，不会查询实时天气。运行此示例需要 Anthropic 集成和凭据。

```python
from langchain.agents import create_agent

def check_weather(location: str) -> str:
    '''Return the weather forecast for the specified location.'''
    return f"It's always sunny in {location}"

graph = create_agent(
    model="anthropic:claude-sonnet-4-5-20250929",
    tools=[check_weather],
    system_prompt="You are a helpful assistant",
)
inputs = {"messages": [{"role": "user", "content": "what is the weather in sf"}]}
for chunk in graph.stream(inputs, stream_mode="updates"):
    print(chunk)
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="model"></span>`model` | `str \| BaseChatModel` | 是 | 智能体使用的语言模型。可以传模型标识，例如 `"openai:gpt-5.5"`，也可以直接传入聊天模型实例，例如 `ChatOpenAI`。支持的模型标识见 [`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model#model_provider)。另见[模型指南](/docs/models/)及[聊天模型集成](/sections/integrations/chat/)。 |
| <span id="tools"></span>`tools` | `Sequence[BaseTool \| Callable[..., Any] \| dict[str, Any]] \| None` | 否 | 默认 `None`。工具、可调用对象或工具字典的序列。为 `None` 或空序列时，图只含模型节点，不会循环调用工具。另见[工具指南](/docs/tools/)。 |
| <span id="system_prompt"></span>`system_prompt` | `str \| SystemMessage \| None` | 否 | 默认 `None`。传给模型的系统提示词。可以直接传入 `SystemMessage`，也可以传入会转换为该类型的字符串。调用模型时，系统消息会加在消息列表开头。 |
| <span id="middleware"></span>`middleware` | `Sequence[AgentMiddleware[StateT_co, ContextT]]` | 否 | 默认 `()`。应用于智能体的中间件实例序列，用于在不同阶段拦截和修改智能体行为。另见[中间件指南](/docs/middleware/overview/)。 |
| <span id="response_format"></span>`response_format` | `ResponseFormat[ResponseT] \| type[ResponseT] \| dict[str, Any] \| None` | 否 | 默认 `None`。结构化响应配置。可以传入 [`ToolStrategy`](https://reference.langchain.com/python/langchain/agents/structured_output/ToolStrategy)、[`ProviderStrategy`](https://reference.langchain.com/python/langchain/agents/structured_output/ProviderStrategy) 或 Pydantic 模型类等原始模式。传入原始模式时，智能体会按模型能力选择合适的策略，并在对话过程中处理结构化输出。另见[结构化输出指南](/docs/structured-output/)。 |
| <span id="state_schema"></span>`state_schema` | `type[AgentState[ResponseT]] \| None` | 否 | 默认 `None`。扩展 `AgentState` 的 `TypedDict` 模式。提供时，智能体会用它代替 `AgentState`，作为合并各中间件状态模式的基础，无需写自定义中间件也能添加状态字段。如果某个字段只与特定钩子或工具有关，通常应在对应中间件上声明。 |
| <span id="context_schema"></span>`context_schema` | `type[ContextT] \| None` | 否 | 默认 `None`。运行上下文的模式。 |
| <span id="checkpointer"></span>`checkpointer` | `Checkpointer \| None` | 否 | 默认 `None`。检查点保存器，用于保存单个线程（例如一次对话）的图状态，可作为对话记忆。 |
| <span id="store"></span>`store` | `BaseStore \| None` | 否 | 默认 `None`。用于跨线程（例如不同对话或用户）持久化数据的存储。 |
| <span id="interrupt_before"></span>`interrupt_before` | `list[str] \| None` | 否 | 默认 `None`。在执行列表中的节点前中断，例如在执行操作前等待用户确认。 |
| <span id="interrupt_after"></span>`interrupt_after` | `list[str] \| None` | 否 | 默认 `None`。在执行列表中的节点后中断，例如直接返回或进一步处理输出。 |
| <span id="debug"></span>`debug` | `bool` | 否 | 默认 `False`。是否输出详细的图执行日志。开启时，将记录节点执行、状态更新和节点间的转移，便于排查中间件行为和智能体执行流程。 |
| <span id="name"></span>`name` | `str \| None` | 否 | 默认 `None`。编译后图的名称。当此图作为子图节点加入其他图时，会自动使用该名称，便于构建多智能体系统。 |
| <span id="cache"></span>`cache` | `BaseCache[Any] \| None` | 否 | 默认 `None`。用于缓存图执行过程的可选缓存实例。 |
| <span id="transformers"></span>`transformers` | `Sequence[TransformerFactory] \| None` | 否 | 默认 `None`。除智能体的默认转换器外，要注册到编译后图上的 `StreamTransformer` 工厂序列。每次调用都会执行 `factory(scope)` 获取新实例。顺序为 `ToolCallTransformer`、通过 `AgentMiddleware.transformers` 声明的工厂、本参数传入的工厂。 |

## 返回值 {#returns}

返回可用于对话交互的编译后状态图，类型为 `CompiledStateGraph[AgentState[ResponseT], ContextT, InputAgentState, OutputAgentState[ResponseT]]`。

## 相关文档 {#related-docs}

- [智能体评估](/docs/test/evals/)
- [使用路由构建多来源知识库](/docs/multi-agent/router-knowledge-base/)
- [用子智能体构建个人助理](/docs/multi-agent/subagents-personal-assistant/)
- [构建按需加载技能的 SQL 助理](/docs/multi-agent/skills-sql-assistant/)
- [用 LangChain 构建语音智能体](/docs/voice-agent/)
