---
status: translated
---

# 设计理念（Philosophy）

LangChain 的目标是让开发者容易上手大语言模型，同时保留构建生产应用需要的灵活性。

LangChain 建立在几项基本判断上：

- 大语言模型（Large Language Models，LLMs）是一项能力很强的新技术。
- 将 LLM 与外部数据源结合，可以发挥更大的作用。
- LLM 会改变应用的形态。未来，会有越来越多的应用以智能体（Agent）的方式运行。
- 这场变化还处于早期。
- 做出一个智能体应用原型并不难，但要让它可靠到可以投入生产，仍然很难。

现在，开发者有两种选择：用 [LangChain](/oss/python/langchain/overview) 保留最大的灵活性和控制权，或者选用 [Deep Agents](/oss/python/deepagents/overview)，同样可以灵活定制，同时直接获得内置的任务规划、文件系统工具、子智能体（Subagents）和上下文管理能力。两者均基于 [LangGraph](/oss/python/langgraph/overview)。

LangChain 有两个重点：

1. **让开发者能用上最合适的模型。** 不同服务商的 API、模型参数和消息格式各不相同。LangChain 统一模型输入和输出，让开发者更容易切换到新的先进模型，避免被单一服务商绑定。
2. **让模型更容易编排涉及外部数据和计算的复杂流程。** 模型能做的不只是生成文本。LangChain 让开发者能定义可由 LLM 动态选用的[工具](/oss/python/langchain/tools)，并帮助解析和访问非结构化数据。

## 历史（History）

随着行业快速发展，LangChain 也在不断变化。下面按时间列出关键节点。

### 2022 年 10 月 24 日 · v0.0.1

ChatGPT 发布前一个月，LangChain 以 Python 软件包的形式发布。它有两项主要内容：

- 对 LLM 的统一抽象。
- 面向常见场景的预设计算步骤，称为链（Chains）。例如，检索增强生成（Retrieval-Augmented Generation，RAG）先检索，再生成。

LangChain 的名字来自「Language」（如 Language Models）和「Chains」。

### 2022 年 12 月

LangChain 加入了首批通用智能体。这些智能体基于 [ReAct 论文](https://arxiv.org/abs/2210.03629)；ReAct 指 Reasoning and Acting（推理与行动）。当时的做法是让 LLM 生成表示工具调用的 JSON，再解析 JSON 来确定要调用哪些工具。

### 2023 年 1 月 · Chat Completion API

OpenAI 发布 Chat Completion API。此前，模型通常接收字符串并返回字符串；Chat Completions API 改为接收一组消息并返回一条消息。其他模型服务商随后采用类似接口，LangChain 也相应支持了消息列表。

### 2023 年 1 月 · JavaScript 版本

LangChain 发布 JavaScript 版本。LLM 和智能体将改变应用的开发方式，而 JavaScript 是许多应用开发者使用的语言。

### 2023 年 2 月

围绕开源项目成立了 LangChain Inc.，目标是让智能体得到广泛使用。团队认为，LangChain 虽然让 LLM 更容易上手，但要实现这个目标，还需要其他组件。

### 2023 年 3 月

OpenAI 在 API 中推出函数调用（Function calling），让模型明确返回表示工具调用的数据。其他服务商陆续跟进，LangChain 也将这一方式作为工具调用的首选，不再主要依靠解析模型生成的 JSON。

### 2023 年 6 月

LangChain Inc. 发布闭源平台 LangSmith，提供可观测性（Observability）和评估（Evals）。构建智能体的一大难点是可靠性，LangSmith 正是为此而做。LangChain 随后加入了与 LangSmith 的集成。

### 2024 年 1 月 · v0.1.0

LangChain 发布首个超出 0.0.x 系列的版本。随着行业从原型走向生产，项目更重视稳定性。

### 2024 年 2 月

开源库 LangGraph 发布。早期 LangChain 提供 LLM 抽象和常见场景的高层接口，却缺少一个能让开发者精确控制智能体运行流程的底层编排工具。LangGraph 补上了这一层。

团队也把开发 LangChain 时积累的经验带到 LangGraph，加入了流式传输（Streaming）、持久化执行（Durable execution）、短期记忆（Short-term memory）和人工介入（Human-in-the-loop）等能力。

### 2024 年 6 月

LangChain 的集成超过 700 个。集成陆续从 LangChain 核心包拆出：主要集成迁入各自的独立包，其余迁入 `langchain-community`。

### 2024 年 10 月

对于需要多次模型调用的 AI 应用，LangGraph 成为推荐的构建方式。随着开发者对可靠性的要求提高，他们需要比高层接口更多的控制权，LangGraph 的底层编排提供了这种灵活性。

LangChain 将大多数旧版链和智能体标为弃用，并提供迁移指南。LangGraph 本身仍保留了一个高层智能体接口：它基于 LangGraph 底层能力构建，接口与 LangChain 过去的 ReAct 智能体一致。

### 2025 年 4 月

模型 API 开始支持更多种类的多模态输入，例如文件、图片和视频。`langchain-core` 随之更新了消息格式，让开发者能用统一的方式传入这些内容。

### 2025 年 10 月 20 日 · v1.0.0

LangChain 1.0 带来两项主要变化：

1. **重做 `langchain` 中的链与智能体。** 旧接口被一个基于 LangGraph 的高层智能体接口取代。该接口最早位于 LangGraph，现迁入 LangChain。官方建议升级；需要继续使用旧版链或智能体的用户可以安装 `langchain-classic`。
2. **统一消息内容格式。** 模型返回的内容从纯文本扩展到推理块、引文、服务端工具调用等。LangChain 更新消息格式，将不同模型服务商的这些返回内容统一起来。

### 2026 年 3 月 15 日 · v0.5.3

[Deep Agents](/oss/python/deepagents/overview) 作为基于 LangGraph 的开源智能体框架发布。LangChain 提供灵活的组件，适合自定义智能体架构；Deep Agents 提供开箱即用的任务规划工具、支持可插拔后端的虚拟文件系统（可用内存、磁盘、LangGraph Store 或沙箱），也能启动子智能体以隔离上下文，适合研究和编程等持续时间较长、流程复杂的任务。如果希望使用预设工具来构建更自主的智能体，可选 Deep Agents；如果希望掌握架构细节，可选 LangChain。
