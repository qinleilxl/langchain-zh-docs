---
title: Runtimes, frameworks, and harnesses
titleZh: 运行时、框架与智能体套件
source: https://docs.langchain.com/oss/python/concepts/products
status: translated
descriptionZh: 理解 LangChain、LangGraph 和 Deep Agents 的区别，按需要选择。
---

# 运行时、框架与智能体套件

LangChain 维护多个用于构建智能体的开源软件包，各自在开发技术栈中承担不同职责。理解[智能体框架](#agent-frameworks-like-langchain)、[智能体运行时](#agent-runtimes-like-langgraph)和[智能体套件](#agent-harnesses-like-the-deep-agents-sdk)的区别，有助于选择合适的工具。

|  | 运行时 | 框架 | 智能体套件 |
| --- | --- | --- | --- |
| 提供的能力 | 持久执行、流式输出、人在回路、持久化 | 抽象与集成 | 预定义工具、提示词、子智能体 |
| 适用场景 | 需要底层控制，或有长时间运行、有状态的工作流和智能体 | 快速上手，或统一团队的开发方式 | 开发自主性更强的智能体，处理复杂且非确定性的任务 |
| 可选工具 | LangGraph、Temporal、Inngest | LangChain、Vercel AI SDK、CrewAI、OpenAI Agents SDK、Google ADK、LlamaIndex | Deep Agents SDK、Claude Agent SDK、Manus |

## 智能体框架，例如 LangChain {#agent-frameworks-like-langchain}

智能体框架提供抽象，降低用大语言模型构建应用的门槛。

[LangChain](/oss/python/langchain/overview) 是智能体框架，提供结构化内容块、智能体循环和中间件等抽象。

LangChain 的抽象既便于上手，也为进阶应用保留了所需的灵活性。

虽然 LangChain 构建在 [LangGraph](/oss/python/langgraph/overview) 之上，但使用 LangChain 不需要先掌握 LangGraph。

其他智能体框架包括 [Vercel AI SDK](https://ai-sdk.dev/docs/introduction)、[CrewAI](https://www.crewai.com/)、[OpenAI Agents SDK](https://openai.github.io/openai-agents-python/)、[Google ADK](https://google.github.io/adk-docs/) 和 [LlamaIndex](https://www.llamaindex.ai/) 等。

### 何时使用 LangChain {#when-to-use-langchain}

以下情况适合使用 LangChain：

- 想快速构建智能体和自主应用。
- 需要模型、工具和智能体循环的标准抽象。
- 想要易用、同时保持灵活的框架。
- 正在构建不需要复杂编排的智能体应用。

## 智能体运行时，例如 LangGraph {#agent-runtimes-like-langgraph}

智能体运行时提供在生产环境运行智能体的工具，包括：

- **持久执行**：智能体可长时间执行，发生故障后可从中断处恢复。
- **流式输出**：支持工作流和响应的流式输出。
- **人在回路**：人可以检查并修改智能体状态，参与监督。
- **持久化**：在线程内以及跨线程持久保存状态。
- **底层控制**：直接控制编排，不依赖高层抽象。

[LangGraph](/oss/python/langgraph/overview) 是底层编排框架和运行时，用于构建、管理和部署长时间运行且有状态的智能体。

智能体框架通常处在更高层，在运行时上运行。例如，LangChain 1.0 构建在 LangGraph 之上。

其他运行时包括 [Temporal](https://temporal.io/)、[Inngest](https://www.inngest.com/) 等持久执行引擎。

### 何时使用 LangGraph {#when-to-use-langgraph}

以下情况适合使用 LangGraph：

- 需要精细控制智能体的底层编排。
- 需要为长时间运行、有状态的智能体提供持久执行。
- 需要构建结合确定性步骤和智能体步骤的复杂工作流。
- 需要生产级基础设施来部署智能体。

## 智能体套件，例如 Deep Agents SDK {#agent-harnesses-like-the-deep-agents-sdk}

智能体套件是开箱即用并带有预设的框架。它内置工具和功能，用于构建复杂且长时间运行的智能体。支持的工具可能包括：

- **任务规划**：通过待办列表跟进多个任务。
- **任务委派**：把工作交给子智能体，避免主智能体的上下文塞满细节。
- **文件系统**：通过不同的存储后端读写文件。
- **令牌管理**：总结对话历史，并移出体积大的工具结果。

[Deep Agents SDK](/oss/python/deepagents/overview) 构建在 LangGraph 上，添加了任务规划、用于管理上下文的文件系统、创建子智能体的能力等功能。

Deep Agents 面向需要规划和分解的复杂多步骤任务，例如使用搜索结果、脚本及其他状态中保存的产物。

其他智能体套件包括 [Claude Agent SDK](https://platform.claude.com/docs/en/agent-sdk/overview)、[Manus](https://manus.im/) 和其他编程 CLI。

### 何时使用 Deep Agents {#when-to-use-deep-agents}

以下情况适合使用 Deep Agents：

- 构建会长时间运行的智能体。
- 构建需要完成复杂、多步骤任务的智能体。
- 希望使用文件系统操作、执行 Bash、自动化上下文工程等预设工具。
- 希望使用预设提示词和子智能体。

如果想在生产环境运行这套智能体套件，又不想管理基础设施，可先用 [Managed Deep Agents](/langsmith/python/managed-deep-agents-overview)。如果想使用同一套能力并获得最大的灵活性，可以使用 [Deep Agents SDK](/oss/python/deepagents/overview#self-host-with-the-sdk) 自行托管智能体，或运行自定义 [Agent Server](/langsmith/deployment)。

## 功能对比 {#feature-comparison}

LangGraph、LangChain 和 Deep Agents 可以完成相似的任务，但各自在不同层级提供集成：

| 功能 | LangGraph | LangChain | Deep Agents |
| --- | --- | --- | --- |
| 短期记忆 | [短期记忆](/oss/python/langgraph/add-memory#add-short-term-memory) | [短期记忆](/oss/python/langchain/short-term-memory) | [`StateBackend`](/oss/python/deepagents/backends#statebackend) |
| 长期记忆 | [长期记忆](/oss/python/langgraph/add-memory#add-long-term-memory) | [长期记忆](/oss/python/langchain/long-term-memory) | [长期记忆](/oss/python/deepagents/memory) |
| 技能 | 无 | [多智能体的技能模式](/oss/python/langchain/multi-agent/skills) | [技能](/oss/python/deepagents/skills) |
| 子智能体 | [子图](/oss/python/langgraph/use-subgraphs) | [多智能体的子智能体模式](/oss/python/langchain/multi-agent/subagents) | [子智能体](/oss/python/deepagents/subagents) |
| 人在回路 | [中断](/oss/python/langgraph/interrupts) | [人在回路中间件](/oss/python/langchain/human-in-the-loop) | [`interrupt_on` 参数](/oss/python/deepagents/harness#human-in-the-loop) |
| 流式输出 | [流式输出](/oss/python/langgraph/streaming) | [智能体事件流](/oss/python/langchain/event-streaming) | [流式输出](/oss/python/deepagents/event-streaming) |

## 了解更多 {#learn-more}

- [LangChain 概览](/oss/python/langchain/overview)
- [LangGraph 概览](/oss/python/langgraph/overview)
- [Managed Deep Agents](/langsmith/python/managed-deep-agents-overview)
- [Deep Agents 概览](/oss/python/deepagents/overview)

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/concepts/products.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
