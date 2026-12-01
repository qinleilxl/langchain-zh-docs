---
title: Component architecture
titleZh: 组件架构
source: https://docs.langchain.com/oss/python/langchain/component-architecture
status: translated
---

> **文档索引**
> 在 [LangChain 文档索引](https://docs.langchain.com/llms.txt)中查看上游文档的完整目录。

# 组件架构

LangChain 的各个组件可以组合起来，构建复杂的 AI 应用。本页用图示说明它们之间的关系。

## 核心组件体系 {#core-component-ecosystem}

下图展示了 LangChain 的主要组件如何组成一个完整的 AI 应用：原始输入经预处理和向量化存储后，可供检索组件查找；聊天模型利用检索结果和工具生成响应；智能体则负责协调整个过程。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph TD
    %% Input processing
    subgraph "📥 Input processing"
        A[Text input] --> B[Document loaders]
        B --> C[Text splitters]
        C --> D[Documents]
    end

    %% Embedding & storage
    subgraph "🔢 Embedding & storage"
        D --> E[Embedding models]
        E --> F[Vectors]
        F --> G[(Vector stores)]
    end

    %% Retrieval
    subgraph "🔍 Retrieval"
        H[User Query] --> I[Embedding models]
        I --> J[Query vector]
        J --> K[Retrievers]
        K --> G
        G --> L[Relevant context]
    end

    %% Generation
    subgraph "🤖 Generation"
        M[Chat models] --> N[Tools]
        N --> O[Tool results]
        O --> M
        L --> M
        M --> P[AI response]
    end

    %% Orchestration
    subgraph "🎯 Orchestration"
        Q[Agents] --> M
        Q --> N
        Q --> K
        Q --> R[Memory]
    end

    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef output fill:#EBD0F0,stroke:#885270,stroke-width:2px,color:#441E33
    classDef neutral fill:#F2FAFF,stroke:#40668D,stroke-width:2px,color:#2F4B68

    class A,H trigger
    class B,C,E,I,K,M,N,Q process
    class D,F,J,L,O,P,R neutral
    class G output
```

### 各组件如何连接 {#how-components-connect}

每一层都建立在前一层的基础上：

1. **输入处理**：把原始数据转化为结构化文档。
2. **向量化与存储**：将文本转化为可检索的向量表示。
3. **检索**：根据用户的查询找出相关信息。
4. **生成**：由 AI 模型生成响应，必要时调用工具。
5. **编排**：通过智能体和记忆系统协调各环节。

## 组件类别 {#component-categories}

LangChain 的主要组件可以按下表分类：

| 类别 | 作用 | 关键组件 | 使用场景 |
| --- | --- | --- | --- |
| **[模型](https://docs.langchain.com/oss/python/langchain/models.md)** | AI 推理与生成 | 聊天模型、大语言模型、嵌入模型 | 文本生成、推理、语义理解 |
| **[工具](https://docs.langchain.com/oss/python/langchain/tools.md)** | 提供外部能力 | API、数据库等 | 网页搜索、数据访问、计算 |
| **[智能体](https://docs.langchain.com/oss/python/langchain/agents.md)** | 编排与推理 | ReAct 智能体、工具调用智能体 | 非确定性工作流、决策 |
| **[记忆](https://docs.langchain.com/oss/python/langchain/short-term-memory.md)** | 保留上下文 | 消息历史、自定义状态 | 对话、有状态的交互 |
| **[检索器](https://docs.langchain.com/oss/python/integrations/retrievers.md)** | 获取信息 | 向量检索器、网页检索器 | RAG、知识库搜索 |
| **[文档处理](https://docs.langchain.com/oss/python/integrations/document_loaders.md)** | 导入数据 | 加载器、切分器、转换器 | PDF 处理、网页数据抓取 |
| **[向量存储](https://docs.langchain.com/oss/python/integrations/vectorstores.md)** | 语义搜索 | Chroma、Pinecone、FAISS | 相似度搜索、存储嵌入向量 |

## 常见模式 {#common-patterns}

### RAG（检索增强生成） {#rag-retrieval-augmented-generation}

检索器根据用户问题找到相关文档。聊天模型同时接收问题和文档，借助检索到的信息生成回答。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    A[User question] --> B[Retriever]
    B --> C[Relevant docs]
    C --> D[Chat model]
    A --> D
    D --> E[Informed response]

    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef neutral fill:#F2FAFF,stroke:#40668D,stroke-width:2px,color:#2F4B68

    class A trigger
    class B,D process
    class C,E neutral
```

### 使用工具的智能体 {#agent-with-tools}

智能体收到请求后先判断是否需要工具。如果需要，它就调用工具，再根据结果重新判断；不再需要工具时便给出最终回答。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    A[User request] --> B[Agent]
    B --> C{Need tool?}
    C -->|Yes| D[Call tool]
    D --> E[Tool result]
    E --> B
    C -->|No| F[Final answer]

    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef decision fill:#FDF3FF,stroke:#7E65AE,stroke-width:2px,color:#504B5F
    classDef neutral fill:#F2FAFF,stroke:#40668D,stroke-width:2px,color:#2F4B68

    class A trigger
    class B,D process
    class C decision
    class E,F neutral
```

### 多智能体系统 {#multi-agent-system}

主管智能体把复杂任务分派给不同的专用智能体，再汇总各自的处理结果，组织成统一的回答。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    A[Complex Task] --> B[Supervisor agent]
    B --> C[Specialist agent 1]
    B --> D[Specialist agent 2]
    C --> E[Results]
    D --> E
    E --> B
    B --> F[Coordinated response]

    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef neutral fill:#F2FAFF,stroke:#40668D,stroke-width:2px,color:#2F4B68

    class A trigger
    class B,C,D process
    class E,F neutral
```

## 了解更多 {#learn-more}

- [创建智能体](https://docs.langchain.com/oss/python/langchain/agents.md)
- [使用工具](https://docs.langchain.com/oss/python/langchain/tools.md)
- [浏览集成](https://docs.langchain.com/oss/python/integrations/providers/overview.md)

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/component-architecture.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
