---
title: "Retrieval"
titleZh: "检索"
descriptionZh: "了解检索增强生成（RAG）的基础组件与架构。"
source: https://docs.langchain.com/oss/javascript/deepagents/retrieval
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可先用索引查找相关页面。

# 检索

大语言模型（LLM）能力很强，但有两个主要限制：

* **上下文有限**：无法一次接收完整语料库。
* **知识静态**：训练数据停留在某个时间点。

检索在查询时获取相关的外部知识，以解决这些问题。这是**检索增强生成（RAG）**的基础，可以用与当前查询相关的信息增强 LLM 的回答。

## 构建知识库 {#building-a-knowledge-base}

**知识库**是供检索使用的文档或结构化数据仓库。

需要自定义知识库时，可使用 LangChain 的文档加载器和向量存储从自己的数据创建一个。

> [!NOTE]
>
> 如果你已有知识库（例如 SQL 数据库、文档数据库、CRM 或内部文档系统），**不必**重新构建。你可以：
>
> * 将它作为**工具**连接到智能体，供智能体式 RAG 使用。
> * 查询知识库，再把检索到的内容作为上下文提供给 LLM（见[两步式 RAG](#2-step-rag)）。

以下教程介绍如何构建可搜索的知识库与最小 RAG 工作流：

<Card title="教程：语义搜索" href="https://docs.langchain.com/oss/javascript/langchain/knowledge-base.md" rich>
学习如何使用 LangChain 的文档加载器、嵌入模型和向量存储，从自己的数据构建可搜索的知识库。

教程会带你构建一个面向 PDF 的搜索引擎，用于检索和提问相关的段落。你还会基于该引擎实现最小 RAG 工作流，了解如何把外部知识纳入 LLM 的推理。
</Card>

### 从检索到 RAG {#from-retrieval-to-rag}

检索使 LLM 在运行时获得相关上下文。大多数实际应用还会再进一步：**把检索和生成结合起来**，生成有依据又贴合上下文的回答。

这就是**检索增强生成（RAG）**的核心思想。检索流程成为更大系统的基础，而这个系统把搜索和生成结合起来。

### 检索流程 {#retrieval-pipeline}

典型的检索工作流如下：

```mermaid actions={true} theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{init: {'flowchart': {'nodeSpacing': 12, 'rankSpacing': 18, 'padding': 4}, 'themeVariables': {'fontSize': '12px'}}}%%
flowchart TB
  subgraph ingest[" "]
    direction LR
    S(["Sources<br>(Google Drive, Slack, Notion, etc.)"]) --> L[Document Loaders]
    L --> A([Documents])
  end
  A --> B[Split into chunks]
  B --> C[Turn into embeddings]
  C --> D[(Vector Store)]
  Q([User Query]) --> E[Query embedding]
  E --> D
  D --> F[Retriever]
  F --> G[LLM uses retrieved info]
  G --> H([Answer])

  classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
  classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
  classDef output fill:#EBD0F0,stroke:#885270,stroke-width:2px,color:#441E33
  classDef neutral fill:#F2FAFF,stroke:#40668D,stroke-width:2px,color:#2F4B68

  class S,Q trigger
  class L,B,C,E,F,G process
  class D output
  class A,H neutral
```

每个组件都是模块化的，可以替换加载器、切分器、嵌入模型或向量存储，无需重写应用逻辑。

### 基础组件 {#building-blocks}

<Card title="文档加载器" href="https://docs.langchain.com/oss/javascript/integrations/document_loaders.md" rich>
从 Google Drive、Slack、Notion 等外部来源载入数据，返回格式统一的 [`Document`](https://reference.langchain.com/javascript/langchain-core/documents/Document) 对象。
</Card>

<Card title="嵌入模型" href="https://docs.langchain.com/oss/javascript/integrations/embeddings.md" rich>
把文本转成数值向量，让含义相近的文本在向量空间中彼此接近。
</Card>

<Card title="向量存储" href="https://docs.langchain.com/oss/javascript/integrations/vectorstores.md" rich>
专门存储和搜索嵌入向量的数据库。
</Card>

<Card title="检索器" href="https://docs.langchain.com/oss/javascript/integrations/retrievers.md" rich>
根据非结构化查询返回文档的接口。
</Card>

## RAG 架构 {#rag-architectures}

系统需求不同，RAG 的实现方式也不同。下面分别介绍每种架构。

| 架构 | 说明 | 控制程度 | 灵活性 | 延迟 | 典型用途 |
| - | - | - | - | - | - |
| **两步式 RAG** | 检索总在生成前进行，简单且可预测 | ✅ 高 | ❌ 低 | ⚡ 快 | 常见问题、文档问答机器人 |
| **智能体式 RAG** | 由 LLM 驱动的智能体在推理时决定*何时*、*如何*检索 | ❌ 低 | ✅ 高 | ⏳ 不固定 | 能使用多种工具的研究助手 |
| **混合式 RAG** | 结合两种方法并加入验证步骤 | ⚖️ 中 | ⚖️ 中 | ⏳ 不固定 | 需要验证质量的领域问答 |

> [!NOTE]
>
> **延迟**：由于 LLM 调用次数的上限已知，**两步式 RAG** 的延迟通常**更可预测**。这建立在 LLM 推理耗时占主导的前提上。实际延迟也受检索步骤影响，例如 API 响应时间、网络延迟或数据库查询耗时，具体取决于所用工具和基础设施。

### 两步式 RAG {#2-step-rag}

在**两步式 RAG**中，检索一定先于生成。架构直观且可预测，适合在生成回答前明确需要检索相关文档的应用。

```mermaid actions={true} theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{init: {'flowchart': {'nodeSpacing': 12, 'rankSpacing': 18, 'padding': 4}, 'themeVariables': {'fontSize': '12px'}}}%%
graph TB
    A[User Question] --> B["Retrieve Relevant Documents"]
    B --> C["Generate Answer"]
    C --> D[Return Answer to User]

    %% Styling
    classDef startend fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:1.5px,color:#030710

    class A,D startend
    class B,C process
```

<Card title="教程：语义搜索" href="https://docs.langchain.com/oss/javascript/langchain/knowledge-base.md" rich>
使用文档加载器、嵌入模型和向量存储构建可搜索的知识库，并在其上运行最小的先检索后生成工作流。
</Card>

<Card title="教程：评估 RAG 应用" href="https://docs.langchain.com/langsmith/evaluate-rag-tutorial.md" rich>
构建简单的先检索后生成应用，并使用 LangSmith 衡量回答的正确性、相关性、是否有依据，以及检索质量。
</Card>

### 智能体式 RAG {#agentic-rag}

**智能体式检索增强生成（RAG）**结合了检索增强生成与智能体推理的优势。由 LLM 驱动的智能体不用固定地在回答前检索文档，而是在交互过程中逐步推理，决定**何时**以及**如何**检索信息。

> [!TIP]
>
> 智能体只需能够调用一个或多个可获取外部知识的**工具**，例如文档加载器、Web API 或数据库查询，就能执行 RAG。

```mermaid actions={true} theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{init: {'flowchart': {'nodeSpacing': 12, 'rankSpacing': 18, 'padding': 4}, 'themeVariables': {'fontSize': '12px'}}}%%
graph TB
    A[User Input / Question] --> B["Agent (LLM)"]
    B --> C{Need external info?}
    C -- Yes --> D["Search using tool(s)"]
    D --> H{Enough to answer?}
    H -- No --> B
    H -- Yes --> I[Generate final answer]
    C -- No --> I
    I --> J[Return to user]

    %% Dark-mode friendly styling
    classDef startend fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef decision fill:#FDF3FF,stroke:#7E65AE,stroke-width:2px,color:#504B5F
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:1.5px,color:#030710

    class A,J startend
    class B,D,I process
    class C,H decision
```

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool, createAgent } from "langchain";

const fetchUrl = tool(
    (url: string) => {
        return `Fetched content from ${url}`;
    },
    { name: "fetch_url", description: "Fetch text content from a URL" }
);

const agent = createAgent({
    model: "claude-sonnet-4-6",
    tools: [fetchUrl],
    systemPrompt,
});
```

**扩展示例：对 LangGraph 的 llms.txt 使用智能体式 RAG**

此示例实现了一个**智能体式 RAG 系统**，帮助用户查询 LangGraph 文档。智能体先加载列有可用文档 URL 的 [llms.txt](https://llmstxt.org/)，再根据用户的问题动态调用 `fetch_documentation` 工具，检索并处理相关内容。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool, createAgent, HumanMessage } from "langchain";
import * as z from "zod";

const ALLOWED_DOMAINS = ["https://docs.langchain.com/"];
const LLMS_TXT = "https://docs.langchain.com/llms.txt";

const fetchDocumentation = tool(
  async (input) => {  // [!code highlight]
    if (!ALLOWED_DOMAINS.some((domain) => input.url.startsWith(domain))) {
      return `Error: URL not allowed. Must start with one of: ${ALLOWED_DOMAINS.join(", ")}`;
    }
    const response = await fetch(input.url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.text();
  },
  {
    name: "fetch_documentation",
    description: "Fetch and convert documentation from a URL",
    schema: z.object({
      url: z.string().describe("The URL of the documentation to fetch"),
    }),
  }
);

const llmsTxtResponse = await fetch(LLMS_TXT);
const llmsTxtContent = await llmsTxtResponse.text();

const systemPrompt = `
You are an expert TypeScript developer and technical assistant.
Your primary role is to help users with questions about LangGraph and related tools.

Instructions:

1. If a user asks a question you're unsure about—or one that likely involves API usage,
   behavior, or configuration—you MUST use the \`fetch_documentation\` tool to consult the relevant docs.
2. When citing documentation, summarize clearly and include relevant context from the content.
3. Do not use any URLs outside of the allowed domain.
4. If a documentation fetch fails, tell the user and proceed with your best expert understanding.

You can access official documentation from the following approved sources:

${llmsTxtContent}

You MUST consult the documentation to get up to date documentation
before answering a user's question about LangGraph.

Your answers should be clear, concise, and technically accurate.
`;

const tools = [fetchDocumentation];

const agent = createAgent({
  model: "claude-sonnet-4-6"
  tools,  // [!code highlight]
  systemPrompt,  // [!code highlight]
  name: "Agentic RAG",
});

const response = await agent.invoke({
  messages: [
    new HumanMessage(
      "Write a short example of a langgraph agent using the " +
      "prebuilt create react agent. the agent should be able " +
      "to look up stock pricing information."
    ),
  ],
});

console.log(response.messages.at(-1)?.content);
```

<Card title="教程：使用 Deep Agents 实现 RAG" href="https://docs.langchain.com/oss/javascript/deepagents/rag.md" rich>
构建文档问答智能体，在查询时检索相关片段，将其转存到文件系统，并把分析工作委派给子智能体。
</Card>

### 混合式 RAG {#hybrid-rag}

混合式 RAG 兼顾两步式和智能体式 RAG 的特点。它引入了查询预处理、检索验证和生成后检查等中间步骤，比固定流水线更灵活，同时仍能控制部分执行过程。

典型组件包括：

* **查询增强**：修改输入问题以改善检索质量，例如重写不清楚的查询、生成多个版本，或者补充上下文来扩展查询。
* **检索验证**：判断检索到的文档是否相关且充分。如果不足，系统可以调整查询并重新检索。
* **回答验证**：检查回答是否准确、完整，是否与来源内容一致。必要时可以重新生成或修订回答。

这种架构通常支持在上述步骤之间多轮迭代：

```mermaid actions={true} theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{init: {'flowchart': {'nodeSpacing': 12, 'rankSpacing': 18, 'padding': 4}, 'themeVariables': {'fontSize': '12px'}}}%%
graph TB
    A[User Question] --> B[Query Enhancement]
    B --> C[Retrieve Documents]
    C --> D{Sufficient Info?}
    D -- No --> E[Refine Query]
    E --> C
    D -- Yes --> F[Generate Answer]
    F --> G{Answer Quality OK?}
    G -- No --> H{Try Different Approach?}
    H -- Yes --> E
    H -- No --> I[Return Best Answer]
    G -- Yes --> I
    I --> J[Return to User]

    classDef startend fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef decision fill:#FDF3FF,stroke:#7E65AE,stroke-width:2px,color:#504B5F
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:1.5px,color:#030710

    class A,J startend
    class B,C,E,F,I process
    class D,G,H decision
```

这种架构适用于：

* 查询含糊或缺少必要信息的应用。
* 需要验证或质量控制步骤的系统。
* 涉及多个来源或需要反复调整的工作流。

<Card title="教程：可自我纠错的智能体式 RAG" href="https://docs.langchain.com/oss/javascript/langgraph/agentic-rag.md" rich>
一个将智能体推理、检索和自我纠错结合起来的**混合式 RAG** 示例。
</Card>

***

通过 MCP 将[这套文档](https://docs.langchain.com/use-these-docs.md)连接到你选用的智能体，即可实时查询。

在 [GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/retrieval.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
