---
title: Learn
titleZh: 学习指南
source: https://docs.langchain.com/oss/python/learn
status: translated
descriptionZh: 通过教程、概念指南与其他资源学习如何使用 LangChain 技术栈构建应用。
---

# 学习指南

本栏目汇集教程、概念指南和补充资源，帮助你用 Managed Deep Agents、Deep Agents、LangChain 和 LangGraph 构建应用。

## 教程 {#tutorials}

下面按照框架介绍常见使用场景。

### Managed Deep Agents {#managed-deep-agents}

推荐使用 [Managed Deep Agents](/langsmith/python/managed-deep-agents-overview) 构建和部署深度智能体。你只管编写智能体，LangSmith 负责执行套件和运行时。

<CardGroup cols={2}>
<Card title="深度研究" href="/oss/python/deepagents/deep-research">
使用 Managed Deep Agents 或 Deep Agents SDK，构建可在网页上进行多步研究的智能体。
</Card>
<Card title="内容创作" href="/oss/python/deepagents/content-builder">
使用 Managed Deep Agents 或 Deep Agents SDK，构建带有品牌语气、技能和图片工具的内容创作智能体。
</Card>
</CardGroup>

### Deep Agents {#deep-agents}

如果想使用与 [Managed Deep Agents](#managed-deep-agents) 相同的智能体套件，同时获得最大的灵活性，可以用 Deep Agents SDK 自行托管智能体，或运行自定义 [Agent Server](/langsmith/deployment)。

<CardGroup cols={3}>
<Card title="深度研究" href="/oss/python/deepagents/deep-research">
使用 Managed Deep Agents 或 Deep Agents SDK，构建可在网页上进行多步研究的智能体。
</Card>
<Card title="内容创作" href="/oss/python/deepagents/content-builder">
使用 Managed Deep Agents 或 Deep Agents SDK，构建带有品牌语气、技能和图片工具的内容创作智能体。
</Card>
<Card title="数据分析" href="/oss/python/deepagents/data-analysis">
使用 Deep Agents SDK 构建数据分析智能体，并把报告发送到 Slack。
</Card>
</CardGroup>

### LangChain {#langchain}

[LangChain](/oss/python/langchain/overview) 的[智能体](/oss/python/langchain/agents)可帮助你快速实现简单的场景。

<CardGroup cols={2}>
<Card title="语义搜索" href="/oss/python/langchain/knowledge-base">
使用 LangChain 组件，为 PDF 构建语义搜索引擎。
</Card>
<Card title="RAG 智能体" href="/oss/python/deepagents/rag">
构建一个使用检索增强生成（RAG）的智能体。
</Card>
<Card title="SQL 智能体" href="/oss/python/langchain/sql-agent">
构建连接数据库的 SQL 智能体，并在执行前加入人工审核。
</Card>
<Card title="语音智能体" href="/oss/python/langchain/voice-agent">
构建一个能够用语音与你交流的智能体。
</Card>
</CardGroup>

### LangGraph {#langgraph}

LangChain 的[智能体](/oss/python/langchain/agents)基于 [LangGraph](/oss/python/langgraph/overview) 的基础组件。如果需要更深度的自定义，你可以直接用 LangGraph 实现智能体。

<CardGroup cols={2}>
<Card title="自定义 RAG 智能体" href="/oss/python/langgraph/agentic-rag">
使用 LangGraph 的基础组件构建 RAG 智能体，精细控制每一步。
</Card>
<Card title="自定义 SQL 智能体" href="/oss/python/langgraph/sql-agent">
直接在 LangGraph 中实现 SQL 智能体，充分掌握流程控制权。
</Card>
</CardGroup>

### 多智能体 {#multi-agent}

这些教程演示了[多智能体模式](/oss/python/langchain/multi-agent)，将 LangChain 智能体与 LangGraph 工作流结合起来。

<CardGroup cols={2}>
<Card title="子智能体：个人助理" href="/oss/python/langchain/multi-agent/subagents-personal-assistant">
构建一个可向子智能体分派工作的个人助理。
</Card>
<Card title="交接：客户支持" href="/oss/python/langchain/multi-agent/handoffs-customer-support">
构建客户支持工作流，让同一个智能体在不同状态间切换。
</Card>
<Card title="路由：知识库" href="/oss/python/langchain/multi-agent/router-knowledge-base">
构建一个多源知识库，将查询路由给专门的智能体。
</Card>
<Card title="技能：SQL 助手" href="/oss/python/langchain/multi-agent/skills-sql-assistant">
构建按需获取上下文、逐步加载专业技能的智能体。
</Card>
</CardGroup>

## 概念概览 {#conceptual-overviews}

这些指南解释 LangChain 和 LangGraph 的核心概念与 API。

<CardGroup cols={2}>
<Card title="记忆" href="/oss/python/concepts/memory">
了解如何在线程内以及跨线程持久保存交互信息。
</Card>
<Card title="上下文工程" href="/oss/python/concepts/context">
学习如何向 AI 应用提供完成任务所需的信息和工具。
</Card>
<Card title="Graph API" href="/oss/python/langgraph/graph-api">
探索 LangGraph 用来声明式构建图的 API。
</Card>
<Card title="Functional API" href="/oss/python/langgraph/functional-api">
封装使用其他框架编写的智能体，在 LangSmith Agent Server 上运行。
</Card>
</CardGroup>

## 其他资源 {#additional-resources}

<CardGroup cols={2}>
<Card title="LangChain 学院" href="/oss/python/langchain/academy">
通过课程和练习提升使用 LangChain 的能力。
</Card>
<Card title="案例研究" href="/oss/python/langgraph/case-studies">
了解其他团队如何在生产环境中使用 LangChain 和 LangGraph。
</Card>
</CardGroup>

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/learn.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
