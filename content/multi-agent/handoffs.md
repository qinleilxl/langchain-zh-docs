---
status: translated
---

# 控制权交接（Handoffs）

**Handoffs（控制权交接）** 会根据状态动态改变智能体行为。[工具](/oss/python/langchain/tools)更新跨轮次保留的状态变量，如 `current_step` 或 `active_agent`。系统读取变量后，可以切换系统提示词、工具等配置，也可以把请求交给另一个 [Agent（智能体）](/oss/python/langchain/agents)。因此，可在不同智能体之间交接，也可动态更改单个智能体的配置。

> [!TIP]
> [OpenAI](https://openai.github.io/openai-agents-python/handoffs/) 最早用 Handoffs 指这种通过工具调用（如 `transfer_to_sales_agent`）在智能体或状态之间转移控制权的方式。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
sequenceDiagram
    participant User
    participant Agent
    participant Workflow State

    User->>Agent: "My phone is broken"
    Note over Agent,Workflow State: Step: Get warranty status<br/>Tools: record_warranty_status
    Agent-->>User: "Is your device under warranty?"

    User->>Agent: "Yes, it's still under warranty"
    Agent->>Workflow State: record_warranty_status("in_warranty")
    Note over Agent,Workflow State: Step: Classify issue<br/>Tools: record_issue_type
    Agent-->>User: "Can you describe the issue?"

    User->>Agent: "The screen is cracked"
    Agent->>Workflow State: record_issue_type("hardware")
    Note over Agent,Workflow State: Step: Provide resolution<br/>Tools: provide_solution, escalate_to_human
    Agent-->>User: "Here's the warranty repair process..."
```

## 主要特点（Key characteristics） {#key-characteristics}

- **状态驱动：** 行为随 `current_step`、`active_agent` 等状态变量变化。
- **用工具切换状态：** 工具更新变量，触发状态转换。
- **直接与用户交互：** 每个状态都按自己的配置直接处理用户消息。
- **状态可持久化：** 状态会跨对话轮次保留。

## 何时使用（When to use） {#when-to-use}

适合需要限制步骤顺序、满足前置条件才开放下一项能力、需要智能体在不同状态下直接和用户对话，或需要构建多阶段对话的情况。客服流程常需要按照特定顺序收集信息，例如先取得保修编号，再处理退款。

## 基本实现（Basic implementation） {#basic-implementation}

核心是让一个[工具](/oss/python/langchain/tools)返回 [`Command`](https://docs.langchain.com/oss/python/langgraph/graph-api#command)，更新状态并切换到下个步骤或智能体：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool
from langchain.messages import ToolMessage
from langgraph.types import Command

@tool
def transfer_to_specialist(runtime) -> Command:
    """Transfer to the specialist agent."""
    return Command(
        update={
            "messages": [
                ToolMessage(  # [!code highlight]
                    content="Transferred to specialist",
                    tool_call_id=runtime.tool_call_id  # [!code highlight]
                )
            ],
            "current_step": "specialist"  # Triggers behavior change
        }
    )
```

> [!NOTE]
> **为什么要带上 `ToolMessage`？** LLM 调用工具后会期待响应。只有提供 `tool_call_id` 匹配的 `ToolMessage`，请求与响应才成对，会话历史才完整。交接工具在更新消息时必须做到这一点。

完整实现见[教程：用 Handoffs 构建客服助手](/oss/python/langchain/multi-agent/handoffs-customer-support)。该教程让同一个智能体在不同配置之间切换。

## 两种实现方式（Implementation approaches） {#implementation-approaches}

可以用[单智能体加中间件](#single-agent-with-middleware)，动态改变一个智能体的配置；也可以用[多个智能体子图](#multiple-agent-subgraphs)，将不同智能体放在不同图节点。

### 单智能体加中间件 {#single-agent-with-middleware}

同一个智能体根据状态改变行为。Middleware（中间件）拦截每次模型调用，动态调整系统提示词和可用工具；工具更新状态变量，触发转换。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import ToolRuntime, tool
from langchain.messages import ToolMessage
from langgraph.types import Command

@tool
def record_warranty_status(
    status: str,
    runtime: ToolRuntime[None, SupportState]
) -> Command:
    """Record warranty status and transition to next step."""
    return Command(
        update={
            "messages": [
                ToolMessage(
                    content=f"Warranty status recorded: {status}",
                    tool_call_id=runtime.tool_call_id
                )
            ],
            "warranty_status": status,
            "current_step": "specialist"  # Update state to trigger transition
        }
    )
```

> [accordion] 完整示例：用中间件实现客服流程
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.agents import AgentState, create_agent
> from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
> from langchain.tools import tool, ToolRuntime
> from langchain.messages import ToolMessage
> from langgraph.checkpoint.memory import InMemorySaver
> from langgraph.types import Command
> from typing import Callable
>
> # 1. Define state with current_step tracker
> class SupportState(AgentState):  # [!code highlight]
>     """Track which step is currently active."""
>     current_step: str = "triage"  # [!code highlight]
>     warranty_status: str | None = None
>
> # 2. Tools update current_step via Command
> @tool
> def record_warranty_status(
>     status: str,
>     runtime: ToolRuntime[None, SupportState]
> ) -> Command:  # [!code highlight]
>     """Record warranty status and transition to next step."""
>     return Command(update={  # [!code highlight]
>         "messages": [  # [!code highlight]
>             ToolMessage(
>                 content=f"Warranty status recorded: {status}",
>                 tool_call_id=runtime.tool_call_id
>             )
>         ],
>         "warranty_status": status,
>         # Transition to next step
>         "current_step": "specialist"    # [!code highlight]
>     })
>
> # 3. Middleware applies dynamic configuration based on current_step
> @wrap_model_call  # [!code highlight]
> def apply_step_config(
>     request: ModelRequest,
>     handler: Callable[[ModelRequest], ModelResponse]
> ) -> ModelResponse:
>     """Configure agent behavior based on current_step."""
>     step = request.state.get("current_step", "triage")  # [!code highlight]
>
>     # Map steps to their configurations
>     configs = {
>         "triage": {
>             "prompt": "Collect warranty information...",
>             "tools": [record_warranty_status]
>         },
>         "specialist": {
>             "prompt": "Provide solutions based on warranty: {warranty_status}",
>             "tools": [provide_solution, escalate]
>         }
>     }
>
>     config = configs[step]
>     request = request.override(  # [!code highlight]
>         system_prompt=config["prompt"].format(**request.state),  # [!code highlight]
>         tools=config["tools"]  # [!code highlight]
>     )
>     return handler(request)
>
> # 4. Create agent with middleware
> agent = create_agent(
>     model,
>     tools=[record_warranty_status, provide_solution, escalate],
>     state_schema=SupportState,
>     middleware=[apply_step_config],  # [!code highlight]
>     checkpointer=InMemorySaver()  # Persist state across turns  # [!code highlight]
> )
> ```

### 多个智能体子图 {#multiple-agent-subgraphs}

不同智能体是图中的不同节点。交接工具通过 `Command.PARENT` 指定下一步执行的节点。

> [!WARNING]
> 子图之间交接需要谨慎做好[上下文工程（Context engineering）](/oss/python/langchain/context-engineering)。单智能体使用中间件时消息历史自然连续；不同智能体之间则必须明确哪些消息要传过去，否则会话历史可能不完整，也可能塞进过多上下文。参见[下文](#context-engineering)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.messages import AIMessage, ToolMessage
from langchain.tools import tool, ToolRuntime
from langgraph.types import Command

@tool
def transfer_to_sales(
    runtime: ToolRuntime,
) -> Command:
    """Transfer to the sales agent."""
    last_ai_message = next(  # [!code highlight]
        msg for msg in reversed(runtime.state["messages"]) if isinstance(msg, AIMessage)  # [!code highlight]
    )  # [!code highlight]
    transfer_message = ToolMessage(  # [!code highlight]
        content="Transferred to sales agent",  # [!code highlight]
        tool_call_id=runtime.tool_call_id,  # [!code highlight]
    )  # [!code highlight]
    return Command(
        goto="sales_agent",
        update={
            "active_agent": "sales_agent",
            "messages": [last_ai_message, transfer_message],  # [!code highlight]
        },
        graph=Command.PARENT
    )
```

> [accordion] 完整示例：销售与技术支持之间交接
>
> 该示例把销售智能体和支持智能体分别放在不同图节点，用交接工具在两个智能体之间转移对话。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import Literal
>
> from langchain.agents import AgentState, create_agent
> from langchain.messages import AIMessage, ToolMessage
> from langchain.tools import tool, ToolRuntime
> from langgraph.graph import StateGraph, START, END
> from langgraph.types import Command
> from typing_extensions import NotRequired
>
>
> # 1. Define state with active_agent tracker
> class MultiAgentState(AgentState):
>     active_agent: NotRequired[str]
>
>
> # 2. Create handoff tools
> @tool
> def transfer_to_sales(
>     runtime: ToolRuntime,
> ) -> Command:
>     """Transfer to the sales agent."""
>     last_ai_message = next(  # [!code highlight]
>         msg for msg in reversed(runtime.state["messages"]) if isinstance(msg, AIMessage)  # [!code highlight]
>     )  # [!code highlight]
>     transfer_message = ToolMessage(  # [!code highlight]
>         content="Transferred to sales agent from support agent",  # [!code highlight]
>         tool_call_id=runtime.tool_call_id,  # [!code highlight]
>     )  # [!code highlight]
>     return Command(
>         goto="sales_agent",
>         update={
>             "active_agent": "sales_agent",
>             "messages": [last_ai_message, transfer_message],  # [!code highlight]
>         },
>         graph=Command.PARENT,
>     )
>
>
> @tool
> def transfer_to_support(
>     runtime: ToolRuntime,
> ) -> Command:
>     """Transfer to the support agent."""
>     last_ai_message = next(  # [!code highlight]
>         msg for msg in reversed(runtime.state["messages"]) if isinstance(msg, AIMessage)  # [!code highlight]
>     )  # [!code highlight]
>     transfer_message = ToolMessage(  # [!code highlight]
>         content="Transferred to support agent from sales agent",  # [!code highlight]
>         tool_call_id=runtime.tool_call_id,  # [!code highlight]
>     )  # [!code highlight]
>     return Command(
>         goto="support_agent",
>         update={
>             "active_agent": "support_agent",
>             "messages": [last_ai_message, transfer_message],  # [!code highlight]
>         },
>         graph=Command.PARENT,
>     )
>
>
> # 3. Create agents with handoff tools
> sales_agent = create_agent(
>     model="google_genai:gemini-4-hydrogen",
>     tools=[transfer_to_support],
>     system_prompt="You are a sales agent. Help with sales inquiries. If asked about technical issues or support, transfer to the support agent.",
> )
>
> support_agent = create_agent(
>     model="google_genai:gemini-4-hydrogen",
>     tools=[transfer_to_sales],
>     system_prompt="You are a support agent. Help with technical issues. If asked about pricing or purchasing, transfer to the sales agent.",
> )
>
>
> # 4. Create agent nodes that invoke the agents
> def call_sales_agent(state: MultiAgentState) -> Command:
>     """Node that calls the sales agent."""
>     response = sales_agent.invoke(state)
>     return response
>
>
> def call_support_agent(state: MultiAgentState) -> Command:
>     """Node that calls the support agent."""
>     response = support_agent.invoke(state)
>     return response
>
>
> # 5. Create router that checks if we should end or continue
> def route_after_agent(
>     state: MultiAgentState,
> ) -> Literal["sales_agent", "support_agent", "__end__"]:
>     """Route based on active_agent, or END if the agent finished without handoff."""
>     messages = state.get("messages", [])
>
>     # Check the last message - if it's an AIMessage without tool calls, we're done
>     if messages:
>         last_msg = messages[-1]
>         if isinstance(last_msg, AIMessage) and not last_msg.tool_calls:  # [!code highlight]
>             return "__end__"  # [!code highlight]
>
>     # Otherwise route to the active agent
>     active = state.get("active_agent", "sales_agent")
>     return active if active else "sales_agent"
>
>
> def route_initial(
>     state: MultiAgentState,
> ) -> Literal["sales_agent", "support_agent"]:
>     """Route to the active agent based on state, default to sales agent."""
>     return state.get("active_agent") or "sales_agent"
>
>
> # 6. Build the graph
> builder = StateGraph(MultiAgentState)
> builder.add_node("sales_agent", call_sales_agent)
> builder.add_node("support_agent", call_support_agent)
>
> # Start with conditional routing based on initial active_agent
> builder.add_conditional_edges(START, route_initial, ["sales_agent", "support_agent"])
>
> # After each agent, check if we should end or route to another agent
> builder.add_conditional_edges(
>     "sales_agent", route_after_agent, ["sales_agent", "support_agent", END]
> )
> builder.add_conditional_edges(
>     "support_agent", route_after_agent, ["sales_agent", "support_agent", END]
> )
>
> graph = builder.compile()
> result = graph.invoke(
>     {
>         "messages": [
>             {
>                 "role": "user",
>                 "content": "Hi, I'm having trouble with my account login. Can you help?",
>             }
>         ]
>     }
> )
>
> for msg in result["messages"]:
>     msg.pretty_print()
> ```

> [!TIP]
> 多数场景使用单智能体加中间件更简单。只有在需要定制智能体实现时才用多个子图，例如某个节点本身就是带有反思或检索步骤的复杂图。

#### 上下文工程（Context engineering） {#context-engineering}

在子图之间交接时，可以精确控制哪些消息传给另一个智能体。这有助于保持会话历史有效，也能避免无关信息干扰下游智能体。详见[上下文工程](/oss/python/langchain/context-engineering)。

**交接时如何处理上下文**

LLM 需要每次工具调用都有对应响应。通过 `Command.PARENT` 把控制权交给另一个智能体时，必须同时传递：

1. **包含工具调用的 `AIMessage`**，即触发交接的消息。
2. **确认交接的 `ToolMessage`**，即人为构造的工具响应。

缺少配对时，接收方看到的会话历史不完整，可能报错或出现异常行为。

下面假定只调用交接工具，没有并行调用其他工具：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
@tool
def transfer_to_sales(runtime: ToolRuntime) -> Command:
    # Get the AI message that triggered this handoff
    last_ai_message = runtime.state["messages"][-1]

    # Create an artificial tool response to complete the pair
    transfer_message = ToolMessage(
        content="Transferred to sales agent",
        tool_call_id=runtime.tool_call_id,
    )

    return Command(
        goto="sales_agent",
        update={
            "active_agent": "sales_agent",
            # Pass only these two messages, not the full subagent history
            "messages": [last_ai_message, transfer_message],
        },
        graph=Command.PARENT,
    )
```

> [!NOTE]
> **为什么不把子智能体的所有消息都传过去？** 完整历史可能包含无关的内部推理，容易让接收方混淆，也会增加 Token 开销。只传这一对交接消息，可以让父图的上下文专注于整体协调。如果接收方还需要更多背景，可以把子智能体的工作结果概括在 `ToolMessage` 中，而不必传原始历史。

**把控制权还给用户**

结束智能体这一轮、把控制权还给用户时，应确保最后一条消息为 `AIMessage`。这样既能保持会话历史有效，也能告知界面智能体已完成工作。

## 实现时要考虑什么（Implementation considerations） {#implementation-considerations}

- **上下文筛选策略：** 每个智能体收到完整历史、筛选后的部分，还是摘要？不同角色需要的上下文可能不同。
- **工具的行为：** 明确交接工具只是修改路由状态，还是同时执行其他操作。例如，调用 `transfer_to_sales()` 时是否也要创建支持工单，还是把创建工单作为单独动作？
- **Token 效率：** 在上下文完整性和开销之间取舍。对话越长，摘要和有选择地传递上下文就越重要。

如需让智能体实时查询文档，可以通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs)。也可以[在 GitHub 上编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/multi-agent/handoffs.mdx)或[报告问题](https://github.com/langchain-ai/docs/issues/new/choose)。
