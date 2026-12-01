---
title: "LangSmith Studio"
titleZh: "LangSmith Studio"
source: "https://docs.langchain.com/langsmith/studio"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# LangSmith Studio

> [!NOTE]
>
> **开始前的准备**
>
> * [LangSmith](https://docs.langchain.com/langsmith/observability.md)
> * [Agent Server](https://docs.langchain.com/langsmith/agent-server.md)
> * [LangGraph CLI](https://docs.langchain.com/langsmith/cli.md)

Studio 是专为智能体设计的集成开发环境。只要智能体系统实现了 Agent Server API 协议，就可以用 Studio 将其可视化、与之交互并进行调试。Studio 也集成了[追踪](https://docs.langchain.com/langsmith/observability-concepts.md)、[评估](https://docs.langchain.com/langsmith/evaluation.md)和[提示词工程](https://docs.langchain.com/langsmith/prompt-context-hub.md#prompts)。

## 功能 {#features}

Studio 的主要功能包括：

* 查看图的架构。
* [运行智能体并与之交互](https://docs.langchain.com/langsmith/use-studio.md#run-application)。
* [管理助手](https://docs.langchain.com/langsmith/use-studio.md#manage-assistants)。
* [管理线程](https://docs.langchain.com/langsmith/use-studio.md#manage-threads)。
* [迭代提示词](https://docs.langchain.com/langsmith/observability-studio.md)。
* [在指定数据集上运行实验](https://docs.langchain.com/langsmith/observability-studio.md#run-experiments-over-a-dataset)。
* 管理[长期记忆](https://docs.langchain.com/oss/python/concepts/memory.md)。
* 使用[时间旅行](https://docs.langchain.com/oss/python/langgraph/use-time-travel.md)调试智能体状态。
* 一键部署到 LangSmith Cloud。
* 通过文字描述[构建无代码智能体](https://docs.langchain.com/langsmith/build-an-agent.md)。

```mermaid actions={false} theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
flowchart
    subgraph LangSmith Agent Server
        A[LangGraph CLI] -->|creates| B(Agent Server deployment)
        B <--> D[Studio]
        B <--> E[SDKs]
        B <--> F[RemoteGraph]
    end

    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710

    class A,B,D,E,F process
```

Studio 支持已部署到 [LangSmith](https://docs.langchain.com/langsmith/deployment-quickstart.md) 的图，也支持通过 [Agent Server](https://docs.langchain.com/langsmith/local-dev-testing.md) 在本地运行的图。

Studio 有两种模式：

### 图模式 {#graph-mode}

图模式提供全部功能，适合详细查看智能体的执行过程，包括经过的节点、中间状态，以及 LangSmith 集成功能，例如将结果加入数据集或 Playground。

### 聊天模式 {#chat-mode}

聊天模式的界面更简单，适合迭代和测试对话智能体。业务用户或只想测试智能体整体行为的用户也可以使用它。图的状态必须包含或扩展 [`MessagesState`](https://docs.langchain.com/oss/python/langgraph/graph-api-state#messagesstate)，才能使用聊天模式。

## 构建无代码智能体 {#build-a-no-code-agent}

Studio 也可以构建无代码智能体。这项功能在 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 提供，[自托管](https://docs.langchain.com/langsmith/self-hosted.md) LangSmith 则不支持。描述你想要的智能体后，[LangSmith Chat](https://docs.langchain.com/langsmith/chat.md) 会起草名称、描述和指令，再建议适合的连接、渠道和计划。检查并保存配置，就可以在同一视图中与智能体聊天和查看它的追踪记录。详情见[用 LangSmith Studio 构建智能体](https://docs.langchain.com/langsmith/build-an-agent.md)。

## 从 Studio 部署 {#deploy-from-studio}

在 Studio [本地测试图](https://docs.langchain.com/langsmith/local-dev-testing.md)后，无需离开 Studio，就能一键部署到 LangSmith Cloud。你可以创建新部署来快速验证原型，也可以重新部署现有的部署。

## 了解更多 {#learn-more}

* 参阅 [Studio 快速入门](https://docs.langchain.com/langsmith/quick-start-studio.md)。

## 视频指南 {#video-guide}

[在 YouTube 上观看视频](https://www.youtube.com/embed/Mi1gSlHwZLM?si=oWCeHQ640zPHoLwn)

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/studio.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
