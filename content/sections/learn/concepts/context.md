---
title: Context overview
titleZh: 上下文概览
source: https://docs.langchain.com/oss/python/concepts/context
status: translated
descriptionZh: 区分上下文的可变性与生命周期，用 LangGraph 管理运行输入、状态和跨会话存储。
---

# 上下文概览

**上下文工程**是指构建动态系统，用正确的格式提供适当的信息和工具，使 AI 应用能够完成任务。上下文可以从两个维度区分：

1. **可变性**：
   - **静态上下文**：执行期间不变的数据，例如用户元数据、数据库连接和工具。
   - **动态上下文**：随着应用运行而变化的数据，例如对话历史、中间结果和工具调用产生的观测结果。
2. **生命周期**：
   - **运行时上下文**：仅在单次运行或调用中有效。
   - **跨会话上下文**：跨多个对话或会话持久保留。

> [!TIP]
>
> 运行时上下文指本地上下文，即代码运行所需的数据和依赖。它不指：
>
> - 大语言模型上下文，即传给模型提示词的数据。
> - 上下文窗口，即可以传给模型的最大令牌数。
>
> 运行时上下文属于依赖注入的一种，可用于优化模型上下文。数据库连接、用户 ID 或 API 客户端等依赖可以在运行时传给工具和节点，不用写死在代码中。例如，你可以使用运行时上下文中的用户元数据查询用户偏好，再将偏好加入模型的上下文窗口。

综合可变性与生命周期，LangGraph 提供三种上下文管理方式：

| 上下文类型 | 说明 | 可变性 | 生命周期 | 访问方法 |
| --- | --- | --- | --- | --- |
| [**静态运行时上下文**](#static-runtime-context) | 启动时传入的用户元数据、工具、数据库连接 | 静态 | 单次运行 | `invoke` 或 `stream` 的 `context` 参数 |
| [**动态运行时上下文（状态）**](#dynamic-runtime-context) | 在一次运行中变化的数据 | 动态 | 单次运行 | LangGraph 状态对象 |
| [**动态跨会话上下文（存储）**](#dynamic-cross-conversation-context) | 对话之间共享的持久数据 | 动态 | 跨会话 | LangGraph 存储 |

## 静态运行时上下文 {#static-runtime-context}

**静态运行时上下文**表示用户元数据、工具、数据库连接等不可变数据。在运行开始时通过 `invoke` 或 `stream` 的 `context` 参数传入，执行过程中不会变化。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
@dataclass
class ContextSchema:
    user_name: str

graph.invoke(
    {"messages": [{"role": "user", "content": "hi!"}]},
    context={"user_name": "John Smith"}  # [!code highlight]
)
```

> [tab] 智能体提示词
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from dataclasses import dataclass
> from langchain.agents import create_agent
> from langchain.agents.middleware import dynamic_prompt, ModelRequest
>
>
> @dataclass
> class ContextSchema:
>     user_name: str
>
> @dynamic_prompt  # [!code highlight]
> def personalized_prompt(request: ModelRequest) -> str:  # [!code highlight]
>     user_name = request.runtime.context.user_name
>     return f"You are a helpful assistant. Address the user as {user_name}."
>
> agent = create_agent(
>     model="claude-sonnet-4-6",
>     tools=[get_weather],
>     middleware=[personalized_prompt],
>     context_schema=ContextSchema
> )
>
> agent.invoke(
>     {"messages": [{"role": "user", "content": "what is the weather in sf"}]},
>     context=ContextSchema(user_name="John Smith")  # [!code highlight]
> )
> ```
>
> 详情见[智能体](/oss/python/langchain/agents)。

> [tab] 工作流节点
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.runtime import Runtime
>
> def node(state: State, runtime: Runtime[ContextSchema]):  # [!code highlight]
>     user_name = runtime.context.user_name
>     ...
> ```
>
> 详情见 [Graph API](/oss/python/langgraph/graph-api-nodes#add-runtime-configuration)。

> [tab] 在工具内
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.tools import tool, ToolRuntime
>
> @tool
> def get_user_email(runtime: ToolRuntime[ContextSchema]) -> str:
>     """Retrieve user information based on user ID."""
>     # simulate fetching user info from a database
>     email = get_user_email_from_db(runtime.context.user_name)  # [!code highlight]
>     return email
> ```
>
> 详情见[工具调用指南](/oss/python/langchain/tools#context)。

> [!TIP]
>
> 可以通过 `Runtime` 对象访问静态上下文，也可以从中取得当前存储和流写入器等其他工具。详情见 [`Runtime` 文档](https://reference.langchain.com/python/langgraph/runtime/Runtime)。

## 动态运行时上下文 {#dynamic-runtime-context}

**动态运行时上下文**表示在单次运行中变化的数据，由 LangGraph 状态对象管理，包括对话历史、中间结果，以及来自工具或模型输出的值。在一次运行内，LangGraph 状态对象可作为[短期记忆](/oss/python/concepts/memory)。

> [tab] 在智能体内
>
> 以下示例演示了如何把状态加入智能体的**提示词**。
>
> 智能体的**工具**也可以按需要读取或更新状态。详情见[工具调用指南](/oss/python/langchain/tools#short-term-memory-state)。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.agents import create_agent
> from langchain.agents.middleware import dynamic_prompt, ModelRequest
> from langchain.agents import AgentState
>
>
> class CustomState(AgentState):  # [!code highlight]
>     user_name: str
>
> @dynamic_prompt  # [!code highlight]
> def personalized_prompt(request: ModelRequest) -> str:  # [!code highlight]
>     user_name = request.state.get("user_name", "User")
>     return f"You are a helpful assistant. User's name is {user_name}"
>
> agent = create_agent(
>     model="claude-sonnet-4-6",
>     tools=[...],
>     state_schema=CustomState,  # [!code highlight]
>     middleware=[personalized_prompt],  # [!code highlight]
> )
>
> agent.invoke({
>     "messages": "hi!",
>     "user_name": "John Smith"
> })
> ```

> [tab] 在工作流内
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing_extensions import TypedDict
> from langchain.messages import AnyMessage
> from langgraph.graph import StateGraph
>
> class CustomState(TypedDict):  # [!code highlight]
>     messages: list[AnyMessage]
>     extra_field: int
>
> def node(state: CustomState):  # [!code highlight]
>     messages = state["messages"]
>     ...
>     return {  # [!code highlight]
>         "extra_field": state["extra_field"] + 1  # [!code highlight]
>     }
>
> builder = StateGraph(State)
> builder.add_node(node)
> builder.set_entry_point("node")
> graph = builder.compile()
> ```

> [!TIP]
>
> **启用记忆**
>
> 详情见[记忆指南](/oss/python/langgraph/add-memory)。启用后，智能体状态可在多次调用之间持久保留；否则，状态只在单次运行中有效。

## 动态跨会话上下文 {#dynamic-cross-conversation-context}

**动态跨会话上下文**是跨多个对话或会话持久保留的可变数据，由 LangGraph 存储管理，包括用户档案、偏好与历史交互。LangGraph 存储在多次运行之间承担[长期记忆](/oss/python/concepts/memory#long-term-memory)的作用，可用于读取或更新这些长期保留的信息。

## 了解更多 {#learn-more}

- [记忆概览](/oss/python/concepts/memory)
- [LangChain 中的短期记忆](/oss/python/langchain/short-term-memory)
- [LangGraph 中的记忆](/oss/python/langgraph/add-memory)

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/concepts/context.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
