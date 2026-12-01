---
title: "Router"
titleZh: "路由器"
source: https://docs.langchain.com/oss/javascript/langchain/multi-agent/router
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 路由器

在**路由器**架构中，路由步骤先对输入进行分类，再将其分派给专门的[智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md)。适用于有多个不同**垂直领域**的情形，也就是每个知识领域都需要一个自己的智能体。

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

## 主要特点 {#key-characteristics}

* 路由器拆分查询。
* 并行调用零个或多个专门的智能体。
* 将结果综合成一条连贯的答复。

## 适用场景 {#when-to-use}

当你有多个垂直领域（各自需要专门智能体的知识领域），需要并行查询多个来源，并希望将结果综合为一条答复时，请使用路由器模式。

## 基本实现 {#basic-implementation}

路由器对查询分类，并将它分派给相应的智能体。用 [`Command`](https://docs.langchain.com/oss/javascript/langgraph/graph-api#command) 路由到单个智能体，或使用 [`Send`](https://docs.langchain.com/oss/javascript/langgraph/graph-api#send) 并行分派给多个智能体。

> [tab] 单个智能体
>
> 使用 `Command` 路由到一个专门的智能体：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { z } from "zod";
> import { Command } from "@langchain/langgraph";
>
> const ClassificationResult = z.object({
>   query: z.string(),
>   agent: z.string(),
> });
>
> function classifyQuery(query: string): z.infer<typeof ClassificationResult> {
>   // Use LLM to classify query and determine the appropriate agent
>   // Classification logic here
>   ...
> }
>
> function routeQuery(state: z.infer<typeof ClassificationResult>) {
>   const classification = classifyQuery(state.query);
>
>   // Route to the selected agent
>   return new Command({ goto: classification.agent });
> }
> ```

> [tab] 多个智能体（并行）
>
> 使用 `Send` 并行分派给多个专门的智能体：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { z } from "zod";
> import { Command } from "@langchain/langgraph";
>
> const ClassificationResult = z.object({
>   query: z.string(),
>   agent: z.string(),
> });
>
> function classifyQuery(query: string): z.infer<typeof ClassificationResult>[] {
>   // Use LLM to classify query and determine the appropriate agent
>   // Classification logic here
>   ...
> }
>
> function routeQuery(state: typeof State.State) {
>   const classifications = classifyQuery(state.query);
>
>   // Fan out to selected agents in parallel
>   return classifications.map(
>     (c) => new Send(c.agent, { query: c.query })
>   );
> }
> ```

完整实现见下方教程。

> [card] [教程：用路由构建多来源知识库](https://docs.langchain.com/oss/javascript/langchain/multi-agent/router-knowledge-base.md)
>
> 构建一个路由器，并行查询 GitHub、Notion 和 Slack，再将结果综合成连贯的答复。教程涵盖状态定义、专门的智能体、使用 `Send` 并行执行，以及结果综合。

## 无状态与有状态 {#stateless-vs-stateful}

有两种做法：

* [**无状态路由器**](#stateless)独立处理每个请求。
* [**有状态路由器**](#stateful)在多个请求之间保留对话历史。

## 无状态 {#stateless}

每个请求独立路由，调用之间不保留记忆。多轮对话请参阅[有状态路由器](#stateful)。

> [!TIP]
>
> **路由器与子智能体**：这两种模式都能将工作分派给多个智能体，但作出路由决定的方式不同：
>
> * **路由器**：有一个专门的路由步骤（通常是一次大语言模型调用或基于规则的逻辑），负责对输入分类并将其分派给相应智能体。路由器本身通常不保留对话历史，也不进行多轮编排，只负责预处理。
> * **子智能体**：一个负责协调的主智能体会在对话中动态决定调用哪些[子智能体](https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents.md)。主智能体保留上下文，可以跨轮次调用多个子智能体，并编排复杂的多步工作流。
>
> 如果输入类别明确，且需要确定性的或轻量的分类，请使用**路由器**。如果要根据不断演变的上下文，由大语言模型灵活决定下一步，并编排整个对话流程，请使用**监督智能体**。

## 有状态 {#stateful}

多轮对话要求在多次调用之间保留上下文。

### 封装为工具 {#tool-wrapper}

最简单的做法是将无状态路由器封装为对话智能体可调用的工具。对话智能体负责记忆和上下文，路由器保持无状态。这样无需在多个并行智能体之间管理对话历史。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const searchDocs = tool(
  async ({ query }) => {
    const result = await workflow.invoke({ query }); // [!code highlight]
    return result.finalAnswer;
  },
  {
    name: "search_docs",
    description: "Search across multiple documentation sources",
    schema: z.object({
      query: z.string().describe("The search query"),
    }),
  }
);

// Conversational agent uses the router as a tool
const conversationalAgent = createAgent({
  model,
  tools: [searchDocs],
  systemPrompt: "You are a helpful assistant. Use search_docs to answer questions.",
});
```

### 完整持久化 {#full-persistence}

如果需要路由器本身维护状态，可使用[持久化](https://docs.langchain.com/oss/javascript/langchain/short-term-memory.md)保存消息历史。路由到某个智能体时，从状态提取先前消息，并有选择地将其加入该智能体的上下文。这是可用于[上下文工程](https://docs.langchain.com/oss/javascript/langchain/context-engineering.md)的一种方法。

> [!WARNING]
>
> **有状态路由器需要自定义历史管理。** 如果路由器跨轮次切换智能体，而这些智能体使用不同的语气或提示词，最终用户可能觉得对话不连贯。并行调用时，需要在路由器一层保留历史（输入和综合后的输出），并在路由逻辑中使用这段历史。也可以考虑[交接模式](https://docs.langchain.com/oss/javascript/langchain/multi-agent/handoffs.md)或[子智能体模式](https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents.md)，二者在多轮对话中的行为更明确。

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你选用的智能体，实时获取解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/multi-agent/router.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
