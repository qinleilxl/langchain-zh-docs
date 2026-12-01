---
title: "Philosophy"
titleZh: "设计理念"
descriptionZh: "LangChain 让开发者容易上手大语言模型，也保留生产应用需要的灵活性。"
source: https://docs.langchain.com/oss/javascript/langchain/philosophy
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可先用索引查找相关页面。

# 设计理念

> LangChain 旨在让用大语言模型开发应用变得容易，同时保留生产环境所需的灵活性和可靠性。

LangChain 建立在以下几个基本判断上：

* 大语言模型（LLM）是一项能力强大的新技术。
* 将 LLM 与外部数据源结合，可以发挥更大的作用。
* LLM 会改变未来应用的形态。越来越多的应用会以智能体的方式运行。
* 这场变化仍处于早期。
* 搭出智能体应用的原型不难，但要让它足够可靠、可以投入生产，仍然很难。

如今，开发者可以用 [LangChain](https://docs.langchain.com/oss/javascript/langchain/overview.md) 保持最大的灵活性和控制权，也可以选择 [Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/overview.md)。后者提供近似的灵活性和控制权，还内置了规划、文件系统工具、子智能体和上下文管理，并为这些功能预设了用法。两者都基于 [LangGraph](https://docs.langchain.com/oss/javascript/langgraph/overview.md)。

LangChain 有两个重点：

**1. 让开发者能用上最合适的模型。**

不同模型提供商的 API、模型参数和消息格式各不相同。
LangChain 着重统一模型输入和输出，让开发者可以轻松切换到最新的先进模型，避免被单一提供商锁定。

**2. 让模型更容易编排涉及其他数据和计算的复杂流程。**

模型不只可以*生成文本*，也可以编排需要与其他数据交互的复杂流程。LangChain 让开发者能方便地定义可由 LLM 动态选用的[工具](https://docs.langchain.com/oss/javascript/langchain/tools.md)，也能帮助解析和访问非结构化数据。

## 历史 {#history}

随着这一领域不断变化，LangChain 也在演进。下面列出它和 LLM 应用开发方式共同发展的几个关键节点：

**2022 年 10 月 24 日**

v0.0.1

ChatGPT 发布前一个月，**LangChain 以 Python 软件包的形式发布**，主要包含两部分：

* LLM 的统一抽象。
* 面向常见场景的预设计算步骤，称为链（Chain）。例如，检索增强生成（RAG）先执行检索，再执行生成。

LangChain 的名字来自「Language」（如 Language Models）和「Chains」。

**2022 年 12 月**

LangChain 加入首批通用智能体。

这些智能体基于 [ReAct 论文](https://arxiv.org/abs/2210.03629)；ReAct 指 Reasoning and Acting（推理与行动）。当时让 LLM 生成表示工具调用的 JSON，再解析它来确定需要调用哪些工具。

**2023 年 1 月**

OpenAI 发布 Chat Completion API。

此前，模型通常接收字符串并返回字符串。Chat Completions API 改为接收一组消息并返回一条消息。其他模型提供商随后采用类似接口，LangChain 也相应支持了消息列表。

**2023 年 1 月**

LangChain 发布 JavaScript 版本。

LLM 和智能体会改变应用的开发方式，而 JavaScript 是应用开发者广泛使用的语言。

**2023 年 2 月**

**围绕开源项目成立了 LangChain Inc.**。

公司的主要目标是让智能体得到广泛使用。团队意识到，LangChain 虽然让 LLM 更容易上手，但要实现这个目标仍需要其他组件。

**2023 年 3 月**

OpenAI 在 API 中加入函数调用（function calling）。

API 由此可以直接生成表示工具调用的载荷。其他提供商陆续跟进，LangChain 也将这一方式作为工具调用的首选，不再主要依赖解析生成的 JSON。

**2023 年 6 月**

LangChain Inc. **发布闭源平台 LangSmith**，提供可观测性和评估功能。

构建智能体的一大难点是可靠性，LangSmith 的可观测性和评估能力正是为此而设计。LangChain 也更新了与 LangSmith 的集成。

**2024 年 1 月**

v0.1.0

**LangChain 发布 0.1.0**，这是 0.0.x 系列之后的首个版本。

随着行业从原型走向生产，LangChain 更加重视稳定性。

**2024 年 2 月**

**开源库 LangGraph 发布**。

早期的 LangChain 主要提供 LLM 抽象和面向常见场景的高层接口，却缺少一个能让开发者精确控制智能体运行流程的底层编排工具。LangGraph 补上了这一层。

在开发 LangGraph 时，团队吸收了构建 LangChain 的经验，并补上了流式传输、持久化执行、短期记忆和人工介入等需要的功能。

**2024 年 6 月**

**LangChain 的集成数量超过 700 个。**

集成从 LangChain 核心包拆出：主要集成迁入各自的独立包，其余迁入 `@langchain/community`。

**2024 年 10 月**

对于需要多次调用 LLM 的 AI 应用，LangGraph 成为推荐的构建方式。

随着开发者追求更高的应用可靠性，他们需要比高层接口更细致的控制。LangGraph 提供了这种底层灵活性。LangChain 将大多数链和智能体标为弃用，并提供迁移指南。LangGraph 仍提供一个高层智能体接口：它基于 LangGraph 的底层能力构建，与 LangChain 原有的 ReAct 智能体接口一致。

**2025 年 4 月**

模型 API 开始支持更多多模态内容。

模型开始接受文件、图片和视频等输入。`@langchain/core` 随之更新消息格式，让开发者能够以统一的方式传入这些内容。

**2025 年 10 月 20 日**

v1.0.0

**LangChain 1.0 发布**，包含两项主要变化：

1. 全面重做 `langchain` 中的链与智能体。所有旧接口都由一个基于 LangGraph 的高层智能体接口取代。这个接口最初在 LangGraph 中提供，随后迁入 LangChain。

   官方建议升级。仍需使用旧版链或智能体的用户可以安装 `@langchain/classic`。

2. 统一消息内容格式。模型 API 从返回单纯的文本内容，发展到支持推理块、引文和服务端工具调用等更丰富的输出。LangChain 更新了消息格式，把不同提供商的这些内容统一起来。

**2026 年 3 月 15 日**

v0.5.3

**Deep Agents 发布**，是基于 LangGraph 的开源智能体运行框架。

LangChain 提供灵活组件，便于自定义智能体架构；[Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/overview.md) 则为研究和编程等复杂、耗时的任务提供开箱即用的方案。它内置规划工具、支持可插拔后端（内存、磁盘、LangGraph 存储和沙箱）的虚拟文件系统，也能启动子智能体来隔离上下文。如果想通过预设工具构建更自主的智能体，可以使用 Deep Agents；如果希望完全控制架构，可以使用 LangChain。

***

通过 MCP 将[这套文档](https://docs.langchain.com/use-these-docs.md)连接到你选用的智能体，即可实时查询。

在 [GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/philosophy.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
