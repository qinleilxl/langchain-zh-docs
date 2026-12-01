---
title: "Custom workflow"
titleZh: "自定义工作流"
source: https://docs.langchain.com/oss/javascript/langchain/multi-agent/custom-workflow
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 自定义工作流

在**自定义工作流**架构中，使用 [LangGraph](https://docs.langchain.com/oss/javascript/langgraph/overview.md) 定义适合自己需求的执行流程。你可以完全控制图的结构，包括顺序步骤、条件分支、循环和并行执行。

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

## 主要特点 {#key-characteristics}

* 完全控制图结构。
* 结合确定性逻辑与智能体行为。
* 支持顺序步骤、条件分支、循环和并行执行。
* 将其他模式作为节点嵌入工作流。

## 适用场景 {#when-to-use}

如果子智能体、技能等标准模式不符合要求，或需要将确定性逻辑与智能体行为结合起来，又或场景涉及复杂路由或多阶段处理，请使用自定义工作流。

工作流中的节点可以是简单函数、一次大语言模型调用，或配备[工具](https://docs.langchain.com/oss/javascript/langchain/agents.md)的完整[智能体](https://docs.langchain.com/oss/javascript/langchain/tools.md)。也可以在自定义工作流中组合其他架构，例如将多智能体系统作为单个节点嵌入。

自定义工作流的完整示例见下方教程。

> [card] [教程：用路由构建多来源知识库](https://docs.langchain.com/oss/javascript/langchain/multi-agent/router-knowledge-base.md)
>
> [路由器模式](https://docs.langchain.com/oss/javascript/langchain/multi-agent/router.md)是自定义工作流的一个例子。此教程会带你构建一个路由器，并行查询 GitHub、Notion 和 Slack，再综合结果。
>
> >

## 基本实现 {#basic-implementation}

关键是可以直接在任意 LangGraph 节点内调用 LangChain 智能体，兼顾自定义工作流的灵活性与预构建智能体的易用性：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { z } from "zod";
import { createAgent } from "langchain";
import { StateGraph, START, END, StateSchema, MessagesValue } from "@langchain/langgraph";

const agent = createAgent({ model: "openai:gpt-6.1-sol", tools: [...] });

const AgentState = new StateSchema({
  messages: MessagesValue,
  query: z.string(),
});

const agentNode: GraphNode<typeof AgentState> = (state) => {
  // A LangGraph node that invokes a LangChain agent
  const result = await agent.invoke({
    messages: [{ role: "user", content: state.query }]
  });
  return { answer: result.messages.at(-1)?.content };
}

// Build a simple workflow
const workflow = new StateGraph(State)
  .addNode("agent", agentNode)
  .addEdge(START, "agent")
  .addEdge("agent", END)
  .compile();
```

## 示例：RAG 流水线 {#example-rag-pipeline}

常见用法是将[检索](https://docs.langchain.com/oss/javascript/deepagents/retrieval.md)与智能体结合起来。此示例构建了一个 WNBA 统计助手，可以检索知识库，也能获取实时新闻。

> [accordion] 自定义 RAG 工作流
>
> 此工作流演示三类节点：
>
> * **模型节点**（Rewrite）：使用[结构化输出](https://docs.langchain.com/oss/javascript/langchain/structured-output.md)改写用户查询，改善检索效果。
> * **确定性节点**（Retrieve）：执行向量相似度搜索，无需调用大语言模型。
> * **智能体节点**（Agent）：基于检索到的上下文推理，并且可以通过工具获取更多信息。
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
> > [!TIP]
> >
> > 可以使用 LangGraph 状态在工作流的各步骤之间传递信息。这样，每一步都能读取和更新结构化字段，方便在节点之间共享数据和上下文。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { StateGraph, Annotation, START, END } from "@langchain/langgraph";
> import { createAgent, tool } from "langchain";
> import { ChatOpenAI, OpenAIEmbeddings } from "@langchain/openai";
> import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";
> import * as z from "zod";
>
> const State = Annotation.Root({
>   question: Annotation<string>(),
>   rewrittenQuery: Annotation<string>(),
>   documents: Annotation<string[]>(),
>   answer: Annotation<string>(),
> });
>
> // WNBA knowledge base with rosters, game results, and player stats
> const embeddings = new OpenAIEmbeddings();
> const vectorStore = await MemoryVectorStore.fromTexts(
>   [
>     // Rosters
>     "New York Liberty 2024 roster: Breanna Stewart, Sabrina Ionescu, Jonquel Jones, Courtney Vandersloot.",
>     "Las Vegas Aces 2024 roster: A'ja Wilson, Kelsey Plum, Jackie Young, Chelsea Gray.",
>     "Indiana Fever 2024 roster: Caitlin Clark, Aliyah Boston, Kelsey Mitchell, NaLyssa Smith.",
>     // Game results
>     "2024 WNBA Finals: New York Liberty defeated Minnesota Lynx 3-2 to win the championship.",
>     "June 15, 2024: Indiana Fever 85, Chicago Sky 79. Caitlin Clark had 23 points and 8 assists.",
>     "August 20, 2024: Las Vegas Aces 92, Phoenix Mercury 84. A'ja Wilson scored 35 points.",
>     // Player stats
>     "A'ja Wilson 2024 season stats: 26.9 PPG, 11.9 RPG, 2.6 BPG. Won MVP award.",
>     "Caitlin Clark 2024 rookie stats: 19.2 PPG, 8.4 APG, 5.7 RPG. Won Rookie of the Year.",
>     "Breanna Stewart 2024 stats: 20.4 PPG, 8.5 RPG, 3.5 APG.",
>   ],
>   [{}, {}, {}, {}, {}, {}, {}, {}, {}],
>   embeddings
> );
> const retriever = vectorStore.asRetriever({ k: 5 });
>
> const getLatestNews = tool(
>   async ({ query }) => {
>     // Your news API here
>     return "Latest: The WNBA announced expanded playoff format for 2025...";
>   },
>   {
>     name: "get_latest_news",
>     description: "Get the latest WNBA news and updates",
>     schema: z.object({ query: z.string() }),
>   }
> );
>
> const agent = createAgent({
>   model: "openai:gpt-6.1-sol",
>   tools: [getLatestNews],
> });
>
> const model = new ChatOpenAI({ model: "gpt-6.1-sol" });
>
> const RewrittenQuery = z.object({ query: z.string() });
>
> async function rewriteQuery(state: typeof State.State) {
>   const systemPrompt = `Rewrite this query to retrieve relevant WNBA information.
> The knowledge base contains: team rosters, game results with scores, and player statistics (PPG, RPG, APG).
> Focus on specific player names, team names, or stat categories mentioned.`;
>   const response = await model.withStructuredOutput(RewrittenQuery).invoke([
>     { role: "system", content: systemPrompt },
>     { role: "user", content: state.question },
>   ]);
>   return { rewrittenQuery: response.query };
> }
>
> async function retrieve(state: typeof State.State) {
>   const docs = await retriever.invoke(state.rewrittenQuery);
>   return { documents: docs.map((doc) => doc.pageContent) };
> }
>
> async function callAgent(state: typeof State.State) {
>   const context = state.documents.join("\n\n");
>   const prompt = `Context:\n${context}\n\nQuestion: ${state.question}`;
>   const response = await agent.invoke({
>     messages: [{ role: "user", content: prompt }],
>   });
>   return { answer: response.messages.at(-1)?.contentBlocks };
> }
>
> const workflow = new StateGraph(State)
>   .addNode("rewrite", rewriteQuery)
>   .addNode("retrieve", retrieve)
>   .addNode("agent", callAgent)
>   .addEdge(START, "rewrite")
>   .addEdge("rewrite", "retrieve")
>   .addEdge("retrieve", "agent")
>   .addEdge("agent", END)
>   .compile();
>
> const result = await workflow.invoke({
>   question: "Who won the 2024 WNBA Championship?",
> });
> console.log(result.answer);
> ```
>
> > [!NOTE]
> >
> > 在生产环境中，请用 [Weaviate](https://docs.langchain.com/oss/javascript/integrations/vectorstores/weaviate)、[Pinecone](https://docs.langchain.com/oss/javascript/integrations/vectorstores/pinecone) 或 [MongoDB Atlas](https://docs.langchain.com/oss/javascript/integrations/vectorstores/mongodb_atlas) 等持久化向量存储替代 `MemoryVectorStore`。请参阅[所有向量存储](https://docs.langchain.com/oss/javascript/integrations/vectorstores.md)。

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你选用的智能体，实时获取解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/multi-agent/custom-workflow.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
