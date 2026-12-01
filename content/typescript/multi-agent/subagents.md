---
title: "Subagents"
titleZh: "子智能体"
source: https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 子智能体

在**子智能体**架构中，中央主[智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md)（常称为**监督智能体**）将子智能体作为[工具](https://docs.langchain.com/oss/javascript/langchain/tools.md)来调用和协调。主智能体决定调用哪个子智能体、提供什么输入，以及如何综合结果。默认情况下，子智能体不保留状态，因此不会记得此前的交互，所有对话记忆均由主智能体维护。这样可以隔离[上下文](https://docs.langchain.com/oss/javascript/langchain/context-engineering.md)：每次调用子智能体都使用一个干净的上下文窗口，避免主对话的上下文膨胀。

子智能体需要这类上下文时，也可以传入主智能体的对话历史。请参阅[子智能体的输入](#subagent-inputs)。

如需内置的子智能体支持，请参阅 [Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/subagents.md)。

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

## 主要特点 {#key-characteristics}

* 集中控制：所有路由均经过主智能体。
* 不直接与用户交互：子智能体将结果返回给主智能体，而不是用户（但可在子智能体内部使用[中断](https://docs.langchain.com/oss/javascript/langgraph/interrupts.md#pause-using-interrupt)与用户交互）。
* 通过工具调用子智能体：子智能体以工具形式供主智能体调用。
* 并行执行：主智能体可以在同一轮调用多个子智能体。

> [!NOTE]
>
> **监督智能体与路由器**：监督智能体（即本模式）不同于[路由器](https://docs.langchain.com/oss/javascript/langchain/multi-agent/router.md)。监督智能体是完整的智能体，保留对话上下文，并在多轮对话中动态决定调用哪个子智能体。路由器通常只是一次分类，将任务分派给各个智能体，不会维护持续的对话状态。

## 适用场景 {#when-to-use}

有多个不同领域（如日历、电子邮件、CRM、数据库）、子智能体不需要直接与用户对话，或你需要集中控制工作流时，请使用子智能体模式。对于只有少量[工具](https://docs.langchain.com/oss/javascript/langchain/tools.md)的简单场景，使用[单个智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md)即可。

> [!TIP]
>
> **需要子智能体与用户交互？** 子智能体通常将结果返回给主智能体，不直接与用户对话，但可以在子智能体内部使用[中断](https://docs.langchain.com/oss/javascript/langgraph/interrupts.md#pause-using-interrupt)来暂停执行并收集用户输入。子智能体需要先澄清或获得批准才能继续时，此方法很有用。主智能体仍负责编排，子智能体则可以在任务执行期间向用户获取信息。

## 基本实现 {#basic-implementation}

核心是将子智能体封装成主智能体可调用的工具：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import { z } from "zod";

// Create a subagent
const subagent = createAgent({ model: "google:gemini-4-hydrogen", tools: [...] });

// Wrap it as a tool
const callResearchAgent = tool(
  async ({ query }) => {
    const result = await subagent.invoke({
      messages: [{ role: "user", content: query }]
    });
    return result.messages.at(-1)?.content;
  },
  {
    name: "research",
    description: "Research a topic and return findings",
    schema: z.object({ query: z.string() })
  }
);

// Main agent with subagent as a tool
const mainAgent = createAgent({ model: "google:gemini-4-hydrogen", tools: [callResearchAgent] });
```

> [card] [教程：用子智能体构建个人助理](https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents-personal-assistant.md)
>
> 学习如何用子智能体模式构建个人助理，由一个中央主智能体（监督智能体）协调专门的工作智能体。

## 设计决策 {#design-decisions}

实现子智能体模式时，需要作出几项关键设计决策。下表概述了各种选项，下文逐项展开。

| 决策 | 选项 |
| - | - |
| [**同步与异步**](#sync-vs-async) | 同步（阻塞）或异步（后台执行） |
| [**工具模式**](#tool-patterns) | 每个智能体各用一个工具，或使用单个分派工具 |
| [**子智能体的名称与说明**](#subagent-specs) | 系统提示词、枚举约束或通过工具发现（仅适用于单个分派工具） |
| [**子智能体的输入**](#subagent-inputs) | 只传查询或传入完整上下文 |
| [**子智能体的输出**](#subagent-outputs) | 子智能体结果或完整对话历史 |

## 同步与异步 {#sync-vs-async}

子智能体可以**同步**执行（阻塞）或**异步**执行（在后台运行）。如何选择取决于主智能体是否需要等待结果才能继续。

| 模式 | 主智能体的行为 | 最适合 | 取舍 |
| - | - | - | - |
| **同步** | 等待子智能体完成 | 主智能体需要结果才能继续 | 实现简单，但会阻塞对话 |
| **异步** | 子智能体在后台运行，主智能体继续执行 | 独立任务，用户无需等待 | 能及时响应，但实现更复杂 |

> [!TIP]
>
> 不要与语言中的 `async` / `await` 语法混淆。这里的「异步」指主智能体启动后台作业（通常在单独的进程或服务中），然后继续执行，不等待作业完成。

### 同步（默认） {#synchronous-default}

子智能体调用默认**同步**执行：主智能体等待每个子智能体完成后才继续。如果主智能体的下一步依赖子智能体的结果，请使用同步模式。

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

**何时使用同步模式：**

* 主智能体需要子智能体的结果才能组织答复。
* 任务有顺序依赖（如获取数据 → 分析 → 回复）。
* 子智能体失败时应阻止主智能体作答。

**取舍：**

* 实现简单，只需调用并等待。
* 所有子智能体完成前，用户不会看到回复。
* 长时间运行的任务会让对话一直停在等待状态。

### 异步 {#asynchronous}

子智能体的工作相对独立、主智能体不需要结果就能继续与用户对话时，使用**异步执行**。主智能体启动后台作业后仍可及时回应用户。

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

**何时使用异步模式：**

* 子智能体的工作独立于主对话流程。
* 用户应能在任务执行期间继续对话。
* 希望并行运行多个独立任务。

**三个工具配合的模式：**

1. **启动作业**：启动后台任务并返回作业 ID。
2. **检查状态**：返回当前状态（待处理、运行中、已完成或失败）。
3. **获取结果**：读取已完成的结果。

**作业完成时**：后台作业结束后，应用需要通知用户。一种做法是显示可点击的通知，点击后发送一条 `HumanMessage`，例如「查看 `job_123` 并总结结果」。

## 工具模式 {#tool-patterns}

可以用两种主要方式将子智能体作为工具提供：

| 模式 | 最适合 | 取舍 |
| - | - | - |
| [**每个智能体各用一个工具**](#tool-per-agent) | 细致控制各子智能体的输入和输出 | 设置较多，但更便于定制 |
| [**单个分派工具**](#single-dispatch-tool) | 智能体多、由多个团队开发，以及约定优于配置的场景 | 更容易组合，但单个智能体的定制程度较低 |

### 每个智能体各用一个工具 {#tool-per-agent}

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

关键是将子智能体封装为主智能体可调用的工具：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import * as z from "zod";

// Create a sub-agent
const subagent = createAgent({...});  // [!code highlight]

// Wrap it as a tool  // [!code highlight]
const callSubagent = tool(  // [!code highlight]
  async ({ query }) => {  // [!code highlight]
    const result = await subagent.invoke({
      messages: [{ role: "user", content: query }]
    });
    return result.messages.at(-1)?.text;
  },
  {
    name: "subagent_name",
    description: "subagent_description",
    schema: z.object({
      query: z.string().describe("The query to send to subagent")
    })
  }
);

// Main agent with subagent as a tool  // [!code highlight]
const mainAgent = createAgent({ model, tools: [callSubagent] });  // [!code highlight]
```

主智能体判断任务符合子智能体的说明时，会调用相应的工具，接收结果后继续编排。如何细致控制上下文，请参阅[上下文工程](#context-engineering)。

### 单个分派工具 {#single-dispatch-tool}

另一种做法是通过单个带参数的工具调用临时子智能体，完成独立任务。与[每个智能体各用一个工具](#tool-per-agent)的方法不同，这里不为每个子智能体单独封装工具，而是按约定使用一个 `task` 工具：将任务说明作为用户消息传给子智能体，再将子智能体的最后一条消息作为工具结果返回。

适用于以下需求：由多个团队分别开发智能体、将复杂任务隔离到独立的上下文窗口、无需修改协调器就能不断添加智能体，或更喜欢约定优于定制。这种做法牺牲了一部分上下文工程的灵活性，以换取更简单的智能体组合和更强的上下文隔离。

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

* 单个任务工具：一个带参数的工具，按名称调用任意已注册的子智能体。
* 按约定调用：按名称选择智能体，将任务作为用户消息传入，再把最后一条消息作为工具结果返回。
* 团队可独立开发：各团队可以自行开发和部署智能体。
* 智能体发现：可以在系统提示词中列出可用子智能体，也可[按需提供信息](https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills-sql-assistant.md)，即通过工具按需加载智能体信息。

> [!TIP]
>
> 此方式有一个特点：子智能体可能与主智能体具备完全相同的能力。这时，调用子智能体的主要目的就是**隔离上下文**，让复杂的多步任务在独立的上下文窗口中运行，避免主智能体的对话历史膨胀。子智能体自主完成工作，只返回简明摘要，让主线程聚焦于当前任务。

> [accordion] 带任务分派器的智能体注册表
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { tool, createAgent } from "langchain";
> import * as z from "zod";
>
> // Sub-agents developed by different teams
> const researchAgent = createAgent({
>   model: "gpt-6.1-sol",
>   systemPrompt: "You are a research specialist...",
> });
>
> const writerAgent = createAgent({
>   model: "gpt-6.1-sol",
>   systemPrompt: "You are a writing specialist...",
> });
>
> // Registry of available sub-agents
> const SUBAGENTS = {
>   research: researchAgent,
>   writer: writerAgent,
> };
>
> const task = tool(
>   async ({ agentName, description }) => {
>     const agent = SUBAGENTS[agentName];
>     const result = await agent.invoke({
>       messages: [
>         { role: "user", content: description }
>       ],
>     });
>     return result.messages.at(-1)?.content;
>   },
>   {
>     name: "task",
>     description: `Launch an ephemeral subagent.
>
> Available agents:
> - research: Research and fact-finding
> - writer: Content creation and editing`,
>     schema: z.object({
>       agentName: z
>         .string()
>         .describe("Name of agent to invoke"),
>       description: z
>         .string()
>         .describe("Task description"),
>     }),
>   }
> );
>
> // Main coordinator agent
> const mainAgent = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [task],
>   systemPrompt: (
>     "You coordinate specialized sub-agents. " +
>     "Available: research (fact-finding), " +
>     "writer (content creation). " +
>     "Use the task tool to delegate work."
>   ),
> });
> ```

## 上下文工程 {#context-engineering}

控制上下文如何在主智能体及其子智能体之间传递：

| 类别 | 目的 | 影响 |
| - | - | - |
| [**子智能体的名称与说明**](#subagent-specs) | 让子智能体在需要时被调用 | 主智能体的路由决策 |
| [**子智能体的输入**](#subagent-inputs) | 提供恰当的上下文，让子智能体顺利执行 | 子智能体的表现 |
| [**子智能体的输出**](#subagent-outputs) | 让监督智能体能根据子智能体的结果采取行动 | 主智能体的表现 |

也可参阅智能体[上下文工程](https://docs.langchain.com/oss/javascript/langchain/context-engineering.md)完整指南。

### 子智能体的名称与说明 {#subagent-specs}

子智能体的**名称**和**说明**是主智能体判断该调用哪个子智能体的主要依据。它们会影响模型如何理解和使用子智能体，请谨慎选择。

* **名称**：主智能体引用子智能体时使用的标识。使用清晰、能体现操作的名称，如 `research_agent`、`code_reviewer`。
* **说明**：为主智能体介绍子智能体的能力。具体说明它处理哪些任务，以及何时该调用它。

如果采用[单个分派工具](#single-dispatch-tool)，你还必须告知主智能体有哪些子智能体可调用。
可以根据智能体数量和注册表是静态还是动态，选择不同方式提供这些信息：

| 方法 | 最适合 | 取舍 |
| - | - | - |
| **在系统提示词中列举** | 小型静态智能体列表（少于 10 个） | 简单，但智能体变更时需要更新提示词 |
| **枚举约束** | 小型静态智能体列表（少于 10 个） | 提供显式的类型安全约束，但智能体变更时需要修改代码 |
| **通过工具发现** | 大型或动态的智能体注册表 | 灵活且可扩展，但增加复杂度 |

#### 在系统提示词中列举 {#system-prompt-enumeration}

直接在主智能体的系统提示词中列出可用智能体。主智能体会在指令中看到智能体列表及各自的说明。

**适用场景：**

* 智能体数量少（少于 10 个）且相对固定。
* 智能体注册表很少变化。
* 希望采用最简单的实现。

**示例：**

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

#### 在分派工具上添加枚举约束 {#enum-constraint-on-dispatch-tool}

为分派工具的 `agent_name` 参数添加枚举约束。这样可提供类型安全，并在工具模式中明确列出可用的智能体。

**适用场景：**

* 智能体数量少（少于 10 个）且相对固定。
* 想要类型安全以及明确的智能体名称。
* 比起通过提示词引导，更偏好通过模式验证。

**示例：**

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

提供单独的工具（如 `list_agents` 或 `search_agents`），让主智能体可以按需发现可用智能体。这样可以逐步提供信息，并支持动态注册表。

**适用场景：**

* 智能体很多（超过 10 个）或注册表还在扩张。
* 智能体注册表经常变化，或本身就是动态的。
* 希望缩短提示词并减少 token 用量。
* 不同团队各自管理不同智能体。

**示例：**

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

### 子智能体的输入 {#subagent-inputs}

自定义子智能体执行任务时收到的上下文。对于难以写进静态提示词的输入，如完整的消息历史、先前结果或任务元数据，可以从智能体的状态提取。

```typescript Subagent inputs example expandable theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool, AgentState, ToolMessage } from "langchain";
import { Command } from "@langchain/langgraph";
import * as z from "zod";

// Example of passing the full conversation history to the sub agent via the state.
const callSubagent1 = tool(
  async ({query}) => {
    const state = getCurrentTaskInput<AgentState>();
    // Apply any logic needed to transform the messages into a suitable input
    const subAgentInput = someLogic(query, state.messages);
    const result = await subagent1.invoke({
      messages: subAgentInput,
      // You could also pass other state keys here as needed.
      // Make sure to define these in both the main and subagent's
      // state schemas.
      exampleStateKey: state.exampleStateKey
    });
    return result.messages.at(-1)?.content;
  },
  {
    name: "subagent1_name",
    description: "subagent1_description",
  }
);
```

`some_logic` 决定子智能体收到多少上下文。只传任务说明（`query`）可以隔离子智能体。改为传入父智能体的消息历史（`runtime.state["messages"]`），则可以将先前工作交给子智能体，有助于它继续父智能体已开始的任务，例如接着审查 PR 或修复错误。

[Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/subagents.md#forked-subagents) 将这两种模式命名为 `mode: "isolated"`（默认）和 `mode: "fork"`，并内置了派生功能：派生的子智能体会收到父智能体的完整消息历史（包括工具调用）及其系统提示词。

| 模式 | 子智能体收到的内容 | 最适合 | 取舍 |
| - | - | - | - |
| **隔离**（默认） | 仅有任务说明 | 几乎不需要先前上下文的专注型任务 | 上下文隔离，但父智能体此前的工作要重新做一遍 |
| **派生** | 父智能体的对话历史（在 Deep Agents 中还包括系统提示词） | 继续父智能体已开始的任务 | 可使用先前上下文，代价是提示词更长、隔离性更弱 |

### 子智能体的输出 {#subagent-outputs}

自定义主智能体收到的内容，帮助它作出合适的决策。有两种策略：

1. **提示子智能体**：明确指定应该返回什么。常见问题是子智能体调用了工具或做了推理，却没有把结果写入最后一条消息。请提醒它，监督智能体只能看到最终输出。
2. **用代码整理输出**：返回前调整或补充响应。例如，除了最终文本，还可以通过 [`Command`](https://docs.langchain.com/oss/javascript/langgraph/graph-api#command) 返回特定的状态键。

```typescript Subagent outputs example expandable theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool, ToolMessage } from "langchain";
import { Command } from "@langchain/langgraph";
import * as z from "zod";

const callSubagent1 = tool(
  async ({ query }, config) => {
    const result = await subagent1.invoke({
      messages: [{ role: "user", content: query }]
    });

    // Return a Command to update multiple state keys
    return new Command({
      update: {
        // Pass back additional state from the subagent
        exampleStateKey: result.exampleStateKey,
        messages: [
          new ToolMessage({
            content: result.messages.at(-1)?.text,
            tool_call_id: config.toolCall?.id!
          })
        ]
      }
    });
  },
  {
    name: "subagent1_name",
    description: "subagent1_description",
    schema: z.object({
      query: z.string().describe("The query to send to subagent1")
    })
  }
);
```

## 检查点保存与状态检查 {#checkpointing-and-state-inspection}

子智能体默认采用**继承检查点保存器**模式。每次调用从新的状态开始，支持[中断](https://docs.langchain.com/oss/javascript/langgraph/interrupts.md#pause-using-interrupt)，且可安全并行执行。若需要让某个子智能体在多次调用之间持续保留自己的对话历史，请使用 `checkpointer: true`（延续模式）编译它。各种模式的完整比较见[子图持久化](https://docs.langchain.com/oss/javascript/langgraph/use-subgraphs.md#subgraph-persistence)。

子智能体在工具函数内部调用，LangGraph 无法[静态发现](https://docs.langchain.com/oss/javascript/langgraph/use-subgraphs.md#view-subgraph-state)这些子智能体。因此，[`getState(config, { subgraphs: true })`](https://docs.langchain.com/oss/javascript/langgraph/use-subgraphs#view-subgraph-state) 不会返回子智能体状态。如果需要读取嵌套图状态（如发生[中断](https://docs.langchain.com/oss/javascript/langgraph/interrupts.md#pause-using-interrupt)时），请改为在自定义图的[节点函数](https://docs.langchain.com/oss/javascript/langgraph/use-subgraphs.md#call-a-subgraph-inside-a-node)中调用子智能体。各种模式如何影响状态的可见性，详见[子图持久化](https://docs.langchain.com/oss/javascript/langgraph/use-subgraphs.md#subgraph-persistence)。

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你选用的智能体，实时获取解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/multi-agent/subagents.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
