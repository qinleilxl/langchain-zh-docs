---
status: translated
---

# 自定义工作流（Custom workflow）

在 **Custom workflow（自定义工作流）** 架构中，你可以用 [LangGraph](/oss/python/langgraph/overview) 自行定义执行流程，完全控制图的结构，包括顺序执行、条件分支、循环和并行执行。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    A([Input]) --> B{{Conditional}}
    B -->|path_a| C[Deterministic step]
    B -->|path_b| D((Agentic step))
    C --> G([Output])
    D --> G([Output])

    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef decision fill:#FDF3FF,stroke:#7E65AE,stroke-width:2px,color:#504B5F

    class A,G trigger
    class C,D process
    class B decision
```

## 主要特点（Key characteristics） {#key-characteristics}

- 完全控制图的结构。
- 在同一流程中结合确定性逻辑和智能体行为。
- 支持顺序执行、条件分支、循环和并行执行。
- 可以把其他模式作为节点加入工作流。

## 何时使用（When to use） {#when-to-use}

标准模式（例如 Subagents 或 Skills）无法满足需求，或者需要将确定性逻辑与智能体行为混用、设计复杂路由或多阶段处理时，可以用自定义工作流。

工作流里的节点可以是简单函数、一次 LLM 调用，或一个带[工具](/oss/python/langchain/tools)的完整 [Agent（智能体）](/oss/python/langchain/agents)。你也可以把其他架构组合进来，比如把整个多智能体系统当成一个节点。

完整示例见下方教程。

> [card] [教程：用 Router 构建多来源知识库](/oss/python/langchain/multi-agent/router-knowledge-base)
>
> [Router（路由器）模式](/oss/python/langchain/multi-agent/router)是自定义工作流的一种。该教程实作一个并行查询 GitHub、Notion 和 Slack 并汇总结果的 Router。

## 基本实现（Basic implementation） {#basic-implementation}

关键在于：可以直接在任意 LangGraph 节点中调用 LangChain 智能体，兼顾自定义工作流的灵活性和现成智能体的便利。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from langgraph.graph import StateGraph, START, END

agent = create_agent(model="openai:gpt-6.1-sol", tools=[...])

def agent_node(state: State) -> dict:
    """A LangGraph node that invokes a LangChain agent."""
    result = agent.invoke({
        "messages": [{"role": "user", "content": state["query"]}]
    })
    return {"answer": result["messages"][-1].content}

# Build a simple workflow
workflow = (
    StateGraph(State)
    .add_node("agent", agent_node)
    .add_edge(START, "agent")
    .add_edge("agent", END)
    .compile()
)
```

## 示例：RAG 流程 {#example-rag-pipeline}

一个常见用途是把[检索（Retrieval）](/oss/python/deepagents/retrieval)和智能体结合起来。这个示例构建一个 WNBA 数据助手，既能检索知识库，也能获取实时新闻。

> [accordion] 自定义 RAG 工作流
>
> 流程中有三种节点：
>
> - **模型节点（Rewrite）：** 用[结构化输出（Structured output）](/oss/python/langchain/structured-output)重写用户查询，提高检索效果。
> - **确定性节点（Retrieve）：** 执行向量相似度搜索，不调用 LLM。
> - **智能体节点（Agent）：** 根据检索出的上下文推理，需要时通过工具获取更多信息。
>
> ```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> graph LR
>     A([Query]) --> B{{Rewrite}}
>     B --> C[(Retrieve)]
>     C --> D((Agent))
>     D --> E([Response])
>
>     classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
>     classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
>
>     class A,E trigger
>     class B,C,D process
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import TypedDict
> from pydantic import BaseModel
> from langgraph.graph import StateGraph, START, END
> from langchain.agents import create_agent
> from langchain.tools import tool
> from langchain_openai import ChatOpenAI, OpenAIEmbeddings
> from langchain_core.vectorstores import InMemoryVectorStore
>
> class State(TypedDict):
>     question: str
>     rewritten_query: str
>     documents: list[str]
>     answer: str
>
> # WNBA knowledge base with rosters, game results, and player stats
> embeddings = OpenAIEmbeddings()
> vector_store = InMemoryVectorStore(embeddings)
> vector_store.add_texts([
>     # Rosters
>     "New York Liberty 2024 roster: Breanna Stewart, Sabrina Ionescu, Jonquel Jones, Courtney Vandersloot.",
>     "Las Vegas Aces 2024 roster: A'ja Wilson, Kelsey Plum, Jackie Young, Chelsea Gray.",
>     "Indiana Fever 2024 roster: Caitlin Clark, Aliyah Boston, Kelsey Mitchell, NaLyssa Smith.",
>     # Game results
>     "2024 WNBA Finals: New York Liberty defeated Minnesota Lynx 3-2 to win the championship.",
>     "June 15, 2024: Indiana Fever 85, Chicago Sky 79. Caitlin Clark had 23 points and 8 assists.",
>     "August 20, 2024: Las Vegas Aces 92, Phoenix Mercury 84. A'ja Wilson scored 35 points.",
>     # Player stats
>     "A'ja Wilson 2024 season stats: 26.9 PPG, 11.9 RPG, 2.6 BPG. Won MVP award.",
>     "Caitlin Clark 2024 rookie stats: 19.2 PPG, 8.4 APG, 5.7 RPG. Won Rookie of the Year.",
>     "Breanna Stewart 2024 stats: 20.4 PPG, 8.5 RPG, 3.5 APG.",
> ])
> retriever = vector_store.as_retriever(search_kwargs={"k": 5})
>
> @tool
> def get_latest_news(query: str) -> str:
>     """Get the latest WNBA news and updates."""
>     # Your news API here
>     return "Latest: The WNBA announced expanded playoff format for 2025..."
>
> agent = create_agent(
>     model="openai:gpt-6.1-sol",
>     tools=[get_latest_news],
> )
>
> model = ChatOpenAI(model="gpt-6.1-sol")
>
> class RewrittenQuery(BaseModel):
>     query: str
>
> def rewrite_query(state: State) -> dict:
>     """Rewrite the user query for better retrieval."""
>     system_prompt = """Rewrite this query to retrieve relevant WNBA information.
> The knowledge base contains: team rosters, game results with scores, and player statistics (PPG, RPG, APG).
> Focus on specific player names, team names, or stat categories mentioned."""
>     response = model.with_structured_output(RewrittenQuery).invoke([
>         {"role": "system", "content": system_prompt},
>         {"role": "user", "content": state["question"]}
>     ])
>     return {"rewritten_query": response.query}
>
> def retrieve(state: State) -> dict:
>     """Retrieve documents based on the rewritten query."""
>     docs = retriever.invoke(state["rewritten_query"])
>     return {"documents": [doc.page_content for doc in docs]}
>
> def call_agent(state: State) -> dict:
>     """Generate answer using retrieved context."""
>     context = "\n\n".join(state["documents"])
>     prompt = f"Context:\n{context}\n\nQuestion: {state['question']}"
>     response = agent.invoke({"messages": [{"role": "user", "content": prompt}]})
>     return {"answer": response["messages"][-1].content_blocks}
>
> workflow = (
>     StateGraph(State)
>     .add_node("rewrite", rewrite_query)
>     .add_node("retrieve", retrieve)
>     .add_node("agent", call_agent)
>     .add_edge(START, "rewrite")
>     .add_edge("rewrite", "retrieve")
>     .add_edge("retrieve", "agent")
>     .add_edge("agent", END)
>     .compile()
> )
>
> result = workflow.invoke({"question": "Who won the 2024 WNBA Championship?"})
> print(result["answer"])
> ```
>
> > [!TIP]
> > 用 LangGraph 状态在工作流步骤之间传递信息。每个步骤都能读取和更新结构化字段，从而在节点之间共享数据和上下文。
>
> > [!NOTE]
> > 在生产环境中，用 [Valkey](/oss/python/integrations/vectorstores/valkey)、[Databricks Vector Search](/oss/python/integrations/vectorstores/databricks_vector_search) 或 [MongoDB Atlas](/oss/python/integrations/vectorstores/mongodb_atlas) 等可持久化向量存储替代 `InMemoryVectorStore`。查看[向量存储列表](/oss/python/integrations/vectorstores)。

如需让智能体实时查询文档，可以通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs)。也可以[在 GitHub 上编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/multi-agent/custom-workflow.mdx)或[报告问题](https://github.com/langchain-ai/docs/issues/new/choose)。
