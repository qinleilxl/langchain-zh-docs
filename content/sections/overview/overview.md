---
title: Build
titleZh: 构建概览
source: https://docs.langchain.com/build-overview
status: translated
descriptionZh: 使用 Managed Deep Agents、Deep Agents、LangChain、LangGraph 和 Studio 构建智能体。
---

# 构建概览

LangChain 开源技术栈提供了设计、测试和发布智能体所需的基础组件。你可以逐层配置模型、工具、智能体可用的上下文与记忆，以及封装模型执行循环的智能体套件。

## 选择起点 {#choose-your-starting-point}

Managed Deep Agents、Deep Agents、LangChain 和 LangGraph 共用一套开源技术。根据你需要的控制程度选择起点。如果需要托管部署或希望以无代码方式构建，可以先使用 Managed Deep Agents 或 Studio。

> [tab] Python
>
> <CardGroup cols={3}>
> <Card title="Managed Deep Agents" href="/langsmith/python/managed-deep-agents-overview" cta="开始使用">
> 通过托管部署来处理复杂、耗时的任务。这套完整的智能体套件内置定时任务、子智能体、虚拟文件系统和长期记忆。你只管编写智能体，LangSmith 负责运行套件和运行时。
> </Card>
> <Card title="Deep Agents" href="/oss/python/deepagents/overview" cta="开始使用">
> 同一套 Deep Agents 能力，提供最大的灵活性。你可以自行托管智能体，或者运行自定义 Agent Server 来获得更多运行时控制权。
> </Card>
> <Card title="LangChain" href="/oss/python/langchain/overview" cta="开始使用">
> 精简且可配置的智能体框架。按需组合模型、工具、提示词和中间件。
> </Card>
> <Card title="LangGraph" href="/oss/python/langgraph/overview" icon="langgraph" cta="开始使用">
> 用于有状态且长时间运行的智能体的底层编排工具，支持持久执行、流式输出、记忆和人在回路。
> </Card>
> <Card title="想用无代码方式？" href="/langsmith/build-an-agent" icon="wand" cta="打开 Studio">
> 使用 LangSmith Studio，无需编写代码即可构建和运行智能体。
> </Card>
> </CardGroup>

> [tab] TypeScript
>
> <CardGroup cols={3}>
> <Card title="Managed Deep Agents" href="/langsmith/javascript/managed-deep-agents-overview" cta="开始使用">
> 通过托管部署来处理复杂、耗时的任务。这套完整的智能体套件内置定时任务、子智能体、虚拟文件系统和长期记忆。你只管编写智能体，LangSmith 负责运行套件和运行时。
> </Card>
> <Card title="Deep Agents" href="/oss/javascript/deepagents/overview" cta="开始使用">
> 同一套 Deep Agents 能力，提供最大的灵活性。你可以自行托管智能体，或者运行自定义 Agent Server 来获得更多运行时控制权。
> </Card>
> <Card title="LangChain" href="/oss/javascript/langchain/overview" cta="开始使用">
> 精简且可配置的智能体框架。按需组合模型、工具、提示词和中间件。
> </Card>
> <Card title="LangGraph" href="/oss/javascript/langgraph/overview" icon="langgraph" cta="开始使用">
> 用于有状态且长时间运行的智能体的底层编排工具，支持持久执行、流式输出、记忆和人在回路。
> </Card>
> <Card title="想用无代码方式？" href="/langsmith/build-an-agent" icon="wand" cta="打开 Studio">
> 使用 LangSmith Studio，无需编写代码即可构建和运行智能体。
> </Card>
> </CardGroup>

## 使用现成的智能体 {#use-a-ready-made-agent}

<Card title="Deep Agents Code" href="/oss/deepagents/code/overview" icon="code" cta="安装并运行" rich>
基于 Deep Agents SDK 构建的开源终端编程智能体（`dcode`）。可在会话中切换模型、自定义技能和记忆，并直接从命令行审批 Shell 命令的执行。
</Card>

## 继续探索 {#explore}

> [tab] Python
>
> <CardGroup cols={4}>
> <Card title="集成" href="/oss/python/integrations/providers/overview" icon="plug" cta="浏览提供商">
> 连接模型提供商、向量存储、检索器和其他组件。
> </Card>
> <Card title="学习" href="/oss/python/learn" icon="book" cta="查看教程">
> 按教程与概念指南，学习常见智能体模式和使用场景。
> </Card>
> <Card title="参考" href="/oss/python/reference/overview" icon="code" cta="查看参考">
> 查阅 API 参考、错误代码、发行说明和迁移指南。
> </Card>
> <Card title="参与贡献" href="/oss/python/contributing/overview" icon="heart-plus" cta="开始贡献">
> 为 LangChain 生态系统贡献文档、代码或集成。
> </Card>
> </CardGroup>

> [tab] TypeScript
>
> <CardGroup cols={4}>
> <Card title="集成" href="/oss/javascript/integrations/providers/overview" icon="plug" cta="浏览提供商">
> 连接模型提供商、向量存储、检索器和其他组件。
> </Card>
> <Card title="学习" href="/oss/javascript/learn" icon="book" cta="查看教程">
> 按教程与概念指南，学习常见智能体模式和使用场景。
> </Card>
> <Card title="参考" href="/oss/javascript/reference/overview" icon="code" cta="查看参考">
> 查阅 API 参考、错误代码、发行说明和迁移指南。
> </Card>
> <Card title="参与贡献" href="/oss/javascript/contributing/overview" icon="heart-plus" cta="开始贡献">
> 为 LangChain 生态系统贡献文档、代码或集成。
> </Card>
> </CardGroup>

***

[连接此文档](https://docs.langchain.com/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/build-overview.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
