---
status: translated
---

# 路由器（Router）

在 **Router（路由器）** 架构中，系统先对输入分类，再把任务交给擅长相应领域的 [Agent（智能体）](/oss/python/langchain/agents)。当不同知识领域需要由不同的智能体负责时，这一架构尤其有用。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    A([Query]) --> B[Router]
    B --> C[Agent A]
    B --> D[Agent B]
    B --> E[Agent C]
    C --> F[Synthesize]
    D --> F
    E --> F
    F --> G([Combined answer])

    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710

    class A,G trigger
    class B,C,D,E,F process
```

## 主要特点（Key characteristics） {#key-characteristics}

- Router 将查询拆解为多个部分。
- 可以不调用任何专用智能体，也可以并行调用一个或多个。
- 最后将结果整合成一条连贯的答复。

## 何时使用（When to use） {#when-to-use}

当问题涉及多个独立领域，每个领域需要专用智能体，而且你希望并行查询不同来源并汇总结果时，可以使用 Router。

## 基本实现（Basic implementation） {#basic-implementation}

Router 对查询分类，再把任务交给合适的智能体。路由到单个智能体时使用 [`Command`](https://docs.langchain.com/oss/python/langgraph/graph-api#command)；要并行分发给多个智能体，使用 [`Send`](https://docs.langchain.com/oss/python/langgraph/graph-api#send)。

> [tab] 单个智能体
>
> 用 `Command` 路由到一个专用智能体：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.types import Command
>
> def classify_query(query: str) -> str:
>     """Use LLM to classify query and determine the appropriate agent."""
>     # Classification logic here
>     ...
>
> def route_query(state: State) -> Command:
>     """Route to the appropriate agent based on query classification."""
>     active_agent = classify_query(state["query"])
>
>     # Route to the selected agent
>     return Command(goto=active_agent)
> ```

> [tab] 多个智能体（并行）
>
> 用 `Send` 同时向多个专用智能体分发任务：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import TypedDict
> from langgraph.types import Send
>
> class ClassificationResult(TypedDict):
>     query: str
>     agent: str
>
> def classify_query(query: str) -> list[ClassificationResult]:
>     """Use LLM to classify query and determine which agents to invoke."""
>     # Classification logic here
>     ...
>
> def route_query(state: State):
>     """Route to relevant agents based on query classification."""
>     classifications = classify_query(state["query"])
>
>     # Fan out to selected agents in parallel
>     return [
>         Send(c["agent"], {"query": c["query"]})
>         for c in classifications
>     ]
> ```

完整实现见下方教程。

> [card] [教程：用 Router 构建多来源知识库](/oss/python/langchain/multi-agent/router-knowledge-base)
>
> 构建一个能同时查询 GitHub、Notion 和 Slack 的 Router，再将各方结果整合为一条答复。教程涵盖状态定义、专用智能体、用 `Send` 并行分发，以及结果汇总。

## 无状态与有状态（Stateless vs. stateful） {#stateless-vs-stateful}

常见做法有两种：

- [无状态 Router](#stateless) 独立处理每次请求。
- [有状态 Router](#stateful) 会在请求之间保留会话历史。

## 无状态（Stateless） {#stateless}

每次请求都独立路由，不记住上一次调用。处理多轮对话时，参阅[有状态 Router](#stateful)。

> [!TIP]
> **Router 与 Subagents（子智能体）的区别：** 两种模式都可以分派工作，但它们作出分派决定的方式不同。
>
> - **Router：** 通过独立的路由步骤对输入分类，再把它发给智能体。分类通常只用一次模型调用，或由规则完成。Router 一般不保留对话历史，也不负责编排多轮任务，而是作为前置处理步骤。
> - **Subagents：** 主智能体在对话过程中决定什么时候调用哪些[子智能体](/oss/python/langchain/multi-agent/subagents)。主智能体保留上下文，可以跨多轮调用多个子智能体，编排复杂的多步流程。
>
> 输入类别明确，且只需要轻量或确定性的分类时，用 Router。需要根据持续变化的会话上下文灵活编排、让 LLM 决定下一步时，用主智能体来调度子智能体。

## 有状态（Stateful） {#stateful}

多轮会话需要在多次调用之间保留上下文。

### 封装成工具（Tool wrapper） {#tool-wrapper}

最简单的做法是把无状态 Router 封装成工具，交给对话智能体调用。对话智能体管理记忆和上下文，Router 本身仍不保存状态。这样就不必在多个并行智能体之间协调会话历史。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
@tool
def search_docs(query: str) -> str:
    """Search across multiple documentation sources."""
    result = workflow.invoke({"query": query})  # [!code highlight]
    return result["final_answer"]

# Conversational agent uses the router as a tool
conversational_agent = create_agent(
    model,
    tools=[search_docs],
    system_prompt="You are a helpful assistant. Use search_docs to answer questions."
)
```

### 完整持久化（Full persistence） {#full-persistence}

如果 Router 自己需要维护状态，可以通过[持久化](/oss/python/langchain/short-term-memory)保存消息历史。路由时从状态中读取此前的消息，并挑选对目标智能体有用的部分放进上下文。这是[上下文工程（Context engineering）](/oss/python/langchain/context-engineering)的一项手段。

> [!WARNING]
> **有状态 Router 需要自行管理历史记录。** 如果不同轮次路由给不同的智能体，提示词和语气的差异可能让用户感觉对话不连贯。并行调用时，需要在 Router 层保留输入和汇总后的输出，并在路由判断中使用这些历史。也可考虑 [Handoffs（控制权交接）](/oss/python/langchain/multi-agent/handoffs) 或 [Subagents](/oss/python/langchain/multi-agent/subagents)，这两种模式处理多轮对话的方式更直观。

如需让智能体实时查询文档，可以通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs)。也可以[在 GitHub 上编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/multi-agent/router.mdx)或[报告问题](https://github.com/langchain-ai/docs/issues/new/choose)。
