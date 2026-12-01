---
status: translated
---

# 子智能体（Subagents）

在 **Subagents（子智能体）** 架构中，主 [Agent（智能体）](/oss/python/langchain/agents)把子智能体作为[工具](/oss/python/langchain/tools)调用。这个主智能体也叫 Supervisor（协调者），负责决定调用谁、传什么输入，以及如何合并结果。子智能体默认无状态，不记住以前的交互；会话记忆由主智能体管理。每次调用都在独立的[上下文](/oss/python/langchain/context-engineering)里执行，因此不会让主会话的上下文越积越多。

需要时也可以把主智能体的对话历史传给子智能体，详见[子智能体的输入](#subagent-inputs)。如果希望直接使用内置子智能体，参阅 [Deep Agents](/oss/python/deepagents/subagents)。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    A[User] --> B[Main Agent]
    B --> C[Subagent A]
    B --> D[Subagent B]
    B --> E[Subagent C]
    C --> B
    D --> B
    E --> B
    B --> F[User response]

    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710

    class A,F trigger
    class B,C,D,E process
```

## 主要特点（Key characteristics） {#key-characteristics}

- **集中控制：** 所有路由都经过主智能体。
- **不直接与用户交互：** 子智能体默认把结果返回主智能体，而不是直接发给用户。如有需要，可在子智能体内通过 [Interrupt（中断）](/oss/python/langgraph/interrupts#pause-using-interrupt) 收集用户输入。
- **通过工具调用：** 主智能体以工具方式调用子智能体。
- **并行执行：** 主智能体可以在同一轮调用多个子智能体。

> [!NOTE]
> **Supervisor 与 Router（路由器）有何区别？** Supervisor 本身是一个完整的智能体，保留对话上下文，并跨多个轮次决定调用谁。[Router](/oss/python/langchain/multi-agent/router)通常只做一次分类和分派，不保存持续的会话状态。

## 何时使用（When to use） {#when-to-use}

当任务横跨多个独立领域（例如日历、邮件、CRM 和数据库）、子智能体无须直接与用户对话，或希望集中控制工作流时，适合使用这一模式。只有少量[工具](/oss/python/langchain/tools)的简单场景，使用[单个智能体](/oss/python/langchain/agents)即可。

> [!TIP]
> **需要子智能体与用户交互？** 可以在子智能体内使用 [Interrupt](/oss/python/langgraph/interrupts#pause-using-interrupt) 暂停，收集继续之前所需的澄清或批准。主智能体仍负责整体编排。

## 基本实现（Basic implementation） {#basic-implementation}

将子智能体封装成主智能体可调用的工具：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool
from langchain.agents import create_agent

# Create a subagent
subagent = create_agent(model="google_genai:gemini-4-hydrogen", tools=[...])

# Wrap it as a tool
@tool("research", description="Research a topic and return findings")
def call_research_agent(query: str):
    result = subagent.invoke({"messages": [{"role": "user", "content": query}]})
    return result["messages"][-1].content

# Main agent with subagent as a tool
main_agent = create_agent(model="google_genai:gemini-4-hydrogen", tools=[call_research_agent])
```

> [card] [教程：用 Subagents 构建个人助理](/oss/python/langchain/multi-agent/subagents-personal-assistant)
>
> 由一个主智能体协调不同领域的专用子智能体。

## 设计选择（Design decisions） {#design-decisions}

| 决策 | 选项 |
| - | - |
| [同步或异步](#sync-vs-async) | 同步阻塞，或异步后台执行 |
| [工具模式](#tool-patterns) | 每个子智能体一个工具，或共用一个分派工具 |
| [子智能体说明](#subagent-specs) | 系统提示词、枚举约束、通过工具发现（仅限共用分派工具） |
| [子智能体输入](#subagent-inputs) | 只传查询，或传完整上下文 |
| [子智能体输出](#subagent-outputs) | 传结果，或传完整对话历史 |

## 同步或异步（Sync vs. async） {#sync-vs-async}

子智能体可同步（阻塞）或异步（在后台）执行。取决于主智能体是否依赖结果才能继续。

| 模式 | 主智能体的行为 | 适用场景 | 取舍 |
| - | - | - | - |
| 同步 | 等待子智能体完成 | 需要结果才能继续 | 实现简单，但阻塞对话 |
| 异步 | 在子智能体后台运行时继续 | 任务独立，不应让用户等候 | 响应更及时，但实现更复杂 |

> [!TIP]
> 这里的异步不是 Python 的 `async` / `await` 语法。它指主智能体启动后台任务（通常在独立进程或服务中），然后不等待结果、继续工作。

### 同步（默认） {#synchronous-default}

默认同步调用：主智能体等每个子智能体完成，再执行后续动作。主智能体的下一步依赖结果时，使用这种方式。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
sequenceDiagram
    participant User
    participant Main Agent
    participant Research Subagent

    User->>Main Agent: "What's the weather in Tokyo?"
    Main Agent->>Research Subagent: research("Tokyo weather")
    Note over Main Agent: Waiting for result...
    Research Subagent-->>Main Agent: "Currently 72°F, sunny"
    Main Agent-->>User: "It's 72°F and sunny in Tokyo"
```

**适用情况：**

- 主智能体需要结果来组织回复。
- 任务有顺序依赖（例如先获取数据，再分析，最后回答）。
- 子智能体失败时，主智能体应停止这一步。

**取舍：** 调用后直接等待，容易实现。但所有子智能体完成前用户看不到结果，耗时任务会阻塞会话。

### 异步（Asynchronous） {#asynchronous}

子任务相互独立、主智能体无需先拿到结果就能继续对话时，可以在后台执行子智能体，同时保持主对话可用。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
sequenceDiagram
    participant User
    participant Main Agent
    participant Job System
    participant Contract Reviewer

    User->>Main Agent: "Review this M&A contract"
    Main Agent->>Job System: run_agent("legal_reviewer", task)
    Job System->>Contract Reviewer: Start agent
    Job System-->>Main Agent: job_id: "job_123"
    Main Agent-->>User: "Started review (job_123)"

    Note over Contract Reviewer: Reviewing 150+ pages...

    User->>Main Agent: "What's the status?"
    Main Agent->>Job System: check_status(job_id)
    Job System-->>Main Agent: "running"
    Main Agent-->>User: "Still reviewing contract..."

    Note over Contract Reviewer: Review completes

    User->>Main Agent: "Is it done yet?"
    Main Agent->>Job System: check_status(job_id)
    Job System-->>Main Agent: "completed"
    Main Agent->>Job System: get_result(job_id)
    Job System-->>Main Agent: Contract analysis
    Main Agent-->>User: "Review complete: [findings]"
```

**适用情况：**

- 子任务不依赖主对话的进展。
- 用户应该能在任务运行期间继续聊天。
- 希望并行运行多个独立任务。

**三个工具的模式：**

1. **启动任务：** 开始后台执行，返回任务 ID。
2. **查询状态：** 返回当前状态，例如待运行、运行中、已完成或失败。
3. **获取结果：** 取回完成后的结果。

**完成时的处理：** 应用需要通知用户。一种做法是显示一条通知，用户点击后向主智能体发送类似「查询 job_123 并总结结果」的消息。

## 工具模式（Tool patterns） {#tool-patterns}

| 模式 | 适用场景 | 取舍 |
| - | - | - |
| [每个子智能体一个工具](#tool-per-agent) | 要精确控制各个子智能体的输入与输出 | 初始配置较多，可定制空间大 |
| [共用一个分派工具](#single-dispatch-tool) | 智能体数量多，多个团队以约定方式协作 | 组合简单，单个智能体的定制空间较小 |

### 每个子智能体一个工具 {#tool-per-agent}

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    A[User] --> B[Main Agent]
    B --> C[Subagent A]
    B --> D[Subagent B]
    B --> E[Subagent C]
    C --> B
    D --> B
    E --> B
    B --> F[User response]

    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710

    class A,F trigger
    class B,C,D,E process
```

把每个子智能体封装成主智能体能调用的工具：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool
from langchain.agents import create_agent

# Create a sub-agent
subagent = create_agent(model="...", tools=[...])  # [!code highlight]

# Wrap it as a tool  # [!code highlight]
@tool("subagent_name", description="subagent_description")  # [!code highlight]
def call_subagent(query: str):  # [!code highlight]
    result = subagent.invoke({"messages": [{"role": "user", "content": query}]})
    return result["messages"][-1].content

# Main agent with subagent as a tool  # [!code highlight]
main_agent = create_agent(model="...", tools=[call_subagent])  # [!code highlight]
```

主智能体发现任务符合某个工具的说明时调用它，收到结果后继续编排。更多说明见[上下文工程](#context-engineering)。

### 共用一个分派工具 {#single-dispatch-tool}

另一种做法是用一个带参数的工具为独立任务临时调用子智能体。与[每个子智能体一个工具](#tool-per-agent)不同，它依靠共同约定：使用一个 `task` 工具，把任务说明作为用户消息传给目标子智能体，最后把子智能体的回复作为工具结果返回。

当复杂任务需要拆到各自的上下文窗口、不同团队要独立开发和部署智能体、希望添加智能体时不用改协调者，或想统一交互约定时，这种模式更合适。代价是牺牲部分上下文处理的灵活性，换取更简单的组合方式和上下文隔离。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    A[User] --> B[Main Agent]
    B --> C{task<br/>agent_name, description}
    C -->|research| D[Research Agent]
    C -->|writer| E[Writer Agent]
    C -->|reviewer| F[Reviewer Agent]
    D --> C
    E --> C
    F --> C
    C --> B
    B --> G[User response]

    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef decision fill:#FDF3FF,stroke:#7E65AE,stroke-width:2px,color:#504B5F

    class A,G trigger
    class B,D,E,F process
    class C decision
```

**主要特点：**

- **单一任务工具：** 通过一个带参数的工具，按名称调用任意已注册的子智能体。
- **调用有统一约定：** 通过名字选择智能体，任务作为用户消息传入，最后一条回复作为工具结果返回。
- **团队各自负责：** 各团队可独立开发和部署。
- **可发现：** 在系统提示词中列出可用智能体，也可以通过[渐进式披露（Progressive disclosure）](/oss/python/langchain/multi-agent/skills-sql-assistant)按需加载说明。

> [!TIP]
> 子智能体有时和主智能体具备完全相同的能力。此时调用子智能体的目的主要是隔离上下文：让复杂多步任务在独立窗口完成，只返回简洁摘要，让主会话保持简洁高效。

> [accordion] 智能体注册表与任务分派工具
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.tools import tool
> from langchain.agents import create_agent
>
> # Sub-agents developed by different teams
> research_agent = create_agent(
>     model="gpt-6.1-sol",
>     system_prompt="You are a research specialist..."
> )
>
> writer_agent = create_agent(
>     model="gpt-6.1-sol",
>     system_prompt="You are a writing specialist..."
> )
>
> # Registry of available sub-agents
> SUBAGENTS = {
>     "research": research_agent,
>     "writer": writer_agent,
> }
>
> @tool
> def task(
>     agent_name: str,
>     description: str
> ) -> str:
>     """Launch an ephemeral subagent for a task.
>
>     Available agents:
>     - research: Research and fact-finding
>     - writer: Content creation and editing
>     """
>     agent = SUBAGENTS[agent_name]
>     result = agent.invoke({
>         "messages": [
>             {"role": "user", "content": description}
>         ]
>     })
>     return result["messages"][-1].content
>
> # Main coordinator agent
> main_agent = create_agent(
>     model="gpt-6.1-sol",
>     tools=[task],
>     system_prompt=(
>         "You coordinate specialized sub-agents. "
>         "Available: research (fact-finding), "
>         "writer (content creation). "
>         "Use the task tool to delegate work."
>     ),
> )
> ```

## 上下文工程（Context engineering） {#context-engineering}

控制主智能体与子智能体之间如何传递上下文：

| 类别 | 目的 | 影响 |
| - | - | - |
| [说明](#subagent-specs) | 让主智能体在合适时机调用 | 路由决策 |
| [输入](#subagent-inputs) | 让子智能体得到恰当的上下文 | 子智能体的表现 |
| [输出](#subagent-outputs) | 让主智能体能使用返回结果 | 主智能体的表现 |

也可参阅[智能体上下文工程指南](/oss/python/langchain/context-engineering)。

### 子智能体说明（Subagent specs） {#subagent-specs}

**名称**和**描述**是主智能体决定何时调用哪一个子智能体的主要依据，应仔细设计。

- **名称：** 主智能体用来指代子智能体。用清晰、体现任务的名称，例如 `research_agent`、`code_reviewer`。
- **描述：** 说明它能做什么、何时应调用，尽量具体。

使用[共用分派工具](#single-dispatch-tool)时，还要说明可调用的智能体有哪些。可按团队规模以及注册表是静态还是动态选择方式：

| 方式 | 适用场景 | 取舍 |
| - | - | - |
| **在系统提示词中枚举** | 少量且固定的智能体（少于 10 个） | 简单，但名单变动时要改提示词 |
| **用枚举约束** | 少量且固定的智能体（少于 10 个） | 类型安全，列表明确，但列表变化时要改代码 |
| **通过工具发现** | 注册表大或经常变化 | 灵活可扩展，但实现更复杂 |

#### 在系统提示词中枚举 {#system-prompt-enumeration}

直接在主智能体的系统提示词中列出名称和描述。适用于少量固定智能体、名单很少变化，追求最简单实现的场景。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
main_agent = create_agent(
    model="...",
    tools=[task],
    system_prompt=(
        "You coordinate specialized sub-agents. "
        "Available agents:\n"
        "- research: Research and fact-finding\n"
        "- writer: Content creation and editing\n"
        "- reviewer: Code and document review\n"
        "Use the task tool to delegate work."
    ),
)
```

#### 用枚举约束分派工具 {#enum-constraint-on-dispatch-tool}

给 `agent_name` 加上枚举约束。适用于少量固定智能体，希望严格验证类型，或想用数据模式代替提示词约束的场景。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from enum import Enum

class AgentName(str, Enum):
    RESEARCH = "research"
    WRITER = "writer"
    REVIEWER = "reviewer"

@tool
def task(
    agent_name: AgentName,  # Enum constraint
    description: str
) -> str:
    """Launch an ephemeral subagent for a task."""
    # ...
```

#### 通过工具发现 {#tool-based-discovery}

另提供一个 `list_agents` 之类的工具，让主智能体按需查询当前可用的子智能体。适合超过 10 个智能体、名单经常变，或希望按需加载以节省上下文的场景。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
@tool
def list_agents(query: str = "") -> str:
    """List available subagents, optionally filtered by query."""
    agents = search_agent_registry(query)
    return format_agent_list(agents)

@tool
def task(agent_name: str, description: str) -> str:
    """Launch an ephemeral subagent for a task."""
    # ...

main_agent = create_agent(
    model="...",
    tools=[task, list_agents],
    system_prompt="Use list_agents to discover available subagents, then use task to invoke them."
)
```

### 子智能体输入（Subagent inputs） {#subagent-inputs}

可以加入无法预先写进固定提示词的信息，如完整对话历史、此前的结果或任务的元数据。只传完成当前任务所需的信息。

```python Subagent inputs example expandable theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import AgentState
from langchain.tools import tool, ToolRuntime

class CustomState(AgentState):
    example_state_key: str

@tool(
    "subagent1_name",
    description="subagent1_description"
)
def call_subagent1(query: str, runtime: ToolRuntime[None, CustomState]):
    # Apply any logic needed to transform the messages into a suitable input
    subagent_input = some_logic(query, runtime.state["messages"])
    result = subagent1.invoke({
        "messages": subagent_input,
        # You could also pass other state keys here as needed.
        # Make sure to define these in both the main and subagent's
        # state schemas.
        "example_state_key": runtime.state["example_state_key"]
    })
    return result["messages"][-1].content
```

`some_logic` 决定传递多少上下文。只传任务说明（`query`）可保持隔离；传入主智能体的消息历史（`runtime.state["messages"]`）则可让子智能体接手已有工作，例如接着检查 Pull Request 或修复缺陷。

[Deep Agents](/oss/python/deepagents/subagents#forked-subagents) 区分 `mode: "isolated"`（默认）和 `mode: "fork"`。在分支模式下，子智能体接收父智能体的完整消息历史（包括工具调用）和系统提示词。

| 模式 | 收到的信息 | 适用场景 | 取舍 |
| - | - | - | - |
| 隔离（默认） | 仅任务说明 | 无须过多历史的单项任务 | 保持隔离，但子智能体需要重新获取必要信息 |
| 分支（Forked） | 父会话的消息历史与系统提示词 | 接手父智能体已开始的任务 | 已有背景可复用，占用的上下文更多 |

### 子智能体输出（Subagent outputs） {#subagent-outputs}

常见做法有两种：

1. **在提示词中约定结果。** 明确要求返回哪些信息。常见问题是子智能体调用了工具或做了推理，却没有在最终消息里写出结论。提醒它主智能体只能看到最终输出。
2. **在代码中整理输出。** 用 [`Command`](https://docs.langchain.com/oss/python/langgraph/graph-api#command) 把特定状态字段与最终文本一起返回。

```python Subagent outputs example expandable theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Annotated
from langchain.agents import AgentState
from langchain.tools import InjectedToolCallId
from langgraph.types import Command


@tool(
    "subagent1_name",
    description="subagent1_description"
)
def call_subagent1(
    query: str,
    tool_call_id: Annotated[str, InjectedToolCallId],
) -> Command:
    result = subagent1.invoke({
        "messages": [{"role": "user", "content": query}]
    })
    return Command(update={
        # Pass back additional state from the subagent
        "example_state_key": result["example_state_key"],
        "messages": [
            ToolMessage(
                content=result["messages"][-1].content,
                tool_call_id=tool_call_id
            )
        ]
    })
```

## 检查点与状态查看（Checkpointing and state inspection） {#checkpointing-and-state-inspection}

默认情况下，子智能体继承 Checkpointer（检查点存储）：每次调用从新的状态开始，支持 [Interrupt](/oss/python/langgraph/interrupts#pause-using-interrupt)，也能安全地并行执行。希望同一个子智能体跨调用保存自己的会话历史时，用 `checkpointer=True` 编译它，以启用延续模式。参阅[子图持久化](/oss/python/langgraph/use-subgraphs#subgraph-persistence)。

因为子智能体在工具函数内部被调用，LangGraph 无法做[静态发现](/oss/python/langgraph/use-subgraphs#view-subgraph-state)。因此，用 `get_state` 加 `subgraphs` 不会拿到子智能体的状态。若要读取嵌套图的状态，例如中断期间查看内部进度，请在自定义图中改用[节点函数](/oss/python/langgraph/use-subgraphs#call-a-subgraph-inside-a-node)调用子智能体。不同模式对状态可见性的影响，详见[子图持久化](/oss/python/langgraph/use-subgraphs#subgraph-persistence)。

> [card] [从 langgraph-supervisor 迁移](/oss/python/migrate/langgraph-supervisor)
>
> `langgraph-supervisor` 已不再积极维护。迁移指南说明如何从 `create_supervisor` 转向 Subagents 模式，并包含通过外部 API 回调来中断和恢复的流程。

如需让智能体实时查询文档，可以通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs)。也可以[在 GitHub 上编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/multi-agent/subagents.mdx)或[报告问题](https://github.com/langchain-ai/docs/issues/new/choose)。
