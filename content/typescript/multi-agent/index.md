---
title: "Multi-agent"
titleZh: "多智能体"
source: https://docs.langchain.com/oss/javascript/langchain/multi-agent/index
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 多智能体

多智能体系统协调各个专门组件来处理复杂工作流。不过，并非每项复杂任务都需要这种做法。给单个智能体配上合适的工具（有时是动态工具）和提示词，通常也能达到类似效果。

> [!TIP]
>
> 如需内置的多智能体支持，可以使用 [Managed Deep Agents](https://docs.langchain.com/langsmith/javascript/managed-deep-agents-overview.md)。这是基于 LangChain 的托管式高层运行框架，内置[子智能体](https://docs.langchain.com/oss/javascript/deepagents/subagents.md)、[技能](https://docs.langchain.com/oss/javascript/deepagents/skills.md)、规划、虚拟文件系统和上下文管理功能。如果希望在使用同一 Deep Agents 运行框架的同时获得最大的灵活性，可以使用 [Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/overview.md) 并自行托管智能体，或运行自定义的 [Agent Server](https://docs.langchain.com/langsmith/agent-server.md)。

## 为什么使用多智能体？ {#why-multi-agent}

开发者说他们需要「多智能体」时，通常需要的是以下一项或多项能力：

* **上下文管理**：在不挤满模型上下文窗口的前提下提供专业知识。如果上下文无限、延迟为零，可以将所有知识都塞进同一个提示词；但现实并非如此，因此需要有选择地提供相关信息。
* **分布式开发**：让不同团队独立开发和维护各项能力，再按清晰的边界把它们组合成更大的系统。
* **并行执行**：为子任务启动专门的工作智能体，让它们同时执行以更快得到结果。

以下场景特别适合多智能体模式：单个智能体拥有太多[工具](https://docs.langchain.com/oss/javascript/langchain/tools.md)，难以选择恰当的工具；任务需要大量上下文承载专业知识，例如长提示词和特定领域工具；需要强制遵循先后顺序，确保只有在满足特定条件后才开放某些能力。

> [!TIP]
>
> 多智能体设计的核心是[**上下文工程**](https://docs.langchain.com/oss/javascript/langchain/context-engineering.md)，即决定每个智能体能看到哪些信息。系统的质量取决于每个智能体能否拿到完成任务所需的数据。

## 模式 {#patterns}

下面是构建多智能体系统的几种主要模式，分别适用于不同场景：

| 模式 | 工作原理 |
| - | - |
| [**子智能体**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents.md) | 主智能体把子智能体当作工具来协调。所有路由都由主智能体负责，它决定何时、以何种方式调用各子智能体。 |
| [**交接**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/handoffs.md) | 行为随状态动态变化。工具调用更新状态变量，从而触发路由或配置变更，实现智能体切换，或调整当前智能体的工具和提示词。 |
| [**技能**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills.md) | 按需加载专门的提示词和知识。单个智能体始终掌握控制权，并根据需要从技能中加载上下文。 |
| [**路由器**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/router.md) | 路由步骤先对输入分类，再分派给一个或多个专门的智能体，最后将结果综合成一条答复。 |
| [**自定义工作流**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/custom-workflow.md) | 使用 [LangGraph](https://docs.langchain.com/oss/javascript/langgraph/overview.md) 构建所需的执行流程，将确定性逻辑与智能体行为结合起来。可将其他模式作为节点嵌入工作流。 |

### 选择模式 {#choosing-a-pattern}

使用下表，根据需求选择合适的模式：

| 模式 | 分布式开发 | 并行执行 | 多跳调用 | 直接与用户交互 |
| - | :-: | :-: | :-: | :-: |
| [**子智能体**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents.md) | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐ |
| [**交接**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/handoffs.md) | - | - | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| [**技能**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills.md) | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| [**路由器**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/router.md) | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | - | ⭐⭐⭐ |

* **分布式开发**：不同团队能否独立维护组件？
* **并行执行**：多个智能体能否同时执行？
* **多跳调用**：是否支持依次调用多个子智能体？
* **直接与用户交互**：子智能体能否直接与用户对话？

> [!TIP]
>
> 可以混合使用多种模式。例如，**子智能体**架构可以调用某个工具，再由该工具调用自定义工作流或路由型智能体。子智能体甚至可以使用**技能**模式按需加载上下文。还有很多其他组合方式。

### 图解 {#visual-overview}

> [tab] 子智能体
>
> 主智能体将子智能体作为工具协调。所有路由均由主智能体处理。
>
> ![子智能体模式：主智能体将子智能体作为工具协调](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/pattern-subagents.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=f924dde09057820b08f0c577e08fcfe7)

> [tab] 交接
>
> 智能体通过工具调用在彼此之间移交控制权。每个智能体都可以交给其他智能体，也可以直接回复用户。
>
> ![交接模式：智能体通过工具调用移交控制权](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/pattern-handoffs.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=57d935e6a8efab4afb3faa385113f4dd)

> [tab] 技能
>
> 单个智能体按需加载专门的提示词和知识，并始终掌握控制权。
>
> ![技能模式：单个智能体按需加载专门的上下文](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/pattern-skills.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=119131d1f19be1f0c6fb1e30f080b427)

> [tab] 路由器
>
> 路由步骤对输入分类，并将其分派给专门的智能体，最后综合各方结果。
>
> ![路由器模式：路由步骤对输入分类后分派给专门的智能体](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/pattern-router.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=ceab32819240ba87f3a132357cc78b09)

> [!TIP]
>
> 使用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-multi-agent-index) 追踪智能体之间完整的协调流程。按[追踪快速入门](https://docs.langchain.com/langsmith/trace-with-langchain.md)完成设置。
>
> 也建议设置 [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md)，让它监控追踪、检测问题并提出修复建议。

## 性能对比 {#performance-comparison}

不同模式具有不同的性能特点。了解这些取舍，有助于根据延迟和成本要求选择合适的模式。

**关键指标：**

* **模型调用次数**：调用大语言模型的次数。调用越多，延迟越高（尤其是在串行调用时），每次请求的 API 成本也越高。
* **处理的 token 数**：所有调用的[上下文窗口](https://docs.langchain.com/oss/javascript/langchain/context-engineering.md)用量总和。token 越多，处理成本越高，也越容易达到上下文限制。

### 单次请求 {#one-shot-request}

> **用户：**「买咖啡」

专门处理咖啡的智能体或技能可以调用 `buy_coffee` 工具。

| 模式 | 模型调用次数 | 最适合 |
| - | :-: | :-: |
| [**子智能体**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents.md) | 4 | |
| [**交接**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/handoffs.md) | 3 | ✅ |
| [**技能**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills.md) | 3 | ✅ |
| [**路由器**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/router.md) | 3 | ✅ |

> [tab] 子智能体
>
> **4 次模型调用：**
>
> ![子智能体单次请求：「买咖啡」需要调用模型 4 次](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/oneshot-subagents.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=bd4eeef41d8870bfa887dd0aa97d0b79)

> [tab] 交接
>
> **3 次模型调用：**
>
> ![交接单次请求：「买咖啡」需要调用模型 3 次](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/oneshot-handoffs.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=42ec50519ff04f034050dc77cf869907)

> [tab] 技能
>
> **3 次模型调用：**
>
> ![技能单次请求：「买咖啡」需要调用模型 3 次](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/oneshot-skills.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=c8dbf69ed4509e30e5280e7e8a391dab)

> [tab] 路由器
>
> **3 次模型调用：**
>
> ![路由器单次请求：「买咖啡」需要调用模型 3 次](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/oneshot-router.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=be5707931d3e520e3ae66af544f2cf2f)

**主要结论**：交接、技能和路由器处理单次任务时效率最高，各需调用 3 次。子智能体模式因结果要传回主智能体而多调用一次，换来的是集中控制。

### 重复请求 {#repeat-request}

> **第 1 轮：**「买咖啡」
> **第 2 轮：**「再买一次咖啡」

用户重复同一个请求。

| 模式 | 第 2 轮调用次数 | 两轮合计 | 最适合 |
| - | :-: | :-: | :-: |
| [**子智能体**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents.md) | 4 | 8 | |
| [**交接**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/handoffs.md) | 2 | 5 | ✅ |
| [**技能**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills.md) | 2 | 5 | ✅ |
| [**路由器**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/router.md) | 3 | 6 | |

> [tab] 子智能体
>
> **又调用 4 次，合计 8 次**
>
> * 子智能体按设计**不保留状态**，每次调用都走相同流程。
> * 主智能体保留对话上下文，但子智能体每次都从头开始。
> * 这种做法的上下文隔离性强，但每次都会重复完整流程。

> [tab] 交接
>
> **调用 2 次，合计 5 次**
>
> * 第 1 轮的咖啡智能体**仍处于活动状态**，因为状态得以保留。
> * 无需交接，智能体直接调用 `buy_coffee` 工具（第 1 次）。
> * 智能体回复用户（第 2 次）。
> * **跳过交接，省下 1 次调用。**

> [tab] 技能
>
> **调用 2 次，合计 5 次**
>
> * 技能上下文**已经载入**对话历史。
> * 无需重新加载，智能体直接调用 `buy_coffee` 工具（第 1 次）。
> * 智能体回复用户（第 2 次）。
> * **复用已加载的技能，省下 1 次调用。**

> [tab] 路由器
>
> **又调用 3 次，合计 6 次**
>
> * 路由器**不保留状态**，每个请求都需要调用大语言模型进行路由。
> * 第 2 轮：路由器调用大语言模型（第 1 次）→ 咖啡智能体调用 `buy_coffee`（第 2 次）→ 咖啡智能体回复（第 3 次）。
> * 可以将路由器封装为有状态智能体的工具来优化。

**主要结论**：有状态模式（交接、技能）能为重复请求减少 40%–50% 的调用。子智能体每次请求的成本相同：无状态设计提供了较强的上下文隔离性，代价是重复调用模型。

### 跨领域请求 {#multi-domain}

> **用户：**「对比 Python、JavaScript 和 Rust 在 Web 开发中的表现」

各语言对应的智能体或技能都有约 2,000 个 token 的文档。所有模式都允许并行调用工具。

| 模式 | 模型调用次数 | token 总数 | 最适合 |
| - | :-: | :-: | :-: |
| [**子智能体**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents.md) | 5 | 约 9,000 | ✅ |
| [**交接**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/handoffs.md) | 7+ | 约 14,000 以上 | |
| [**技能**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills.md) | 3 | 约 15,000 | |
| [**路由器**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/router.md) | 5 | 约 9,000 | ✅ |

> [tab] 子智能体
>
> **调用 5 次，约 9,000 个 token**
>
> ![子智能体跨领域请求：并行执行共需调用 5 次](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/multidomain-subagents.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=9cc5d2d46bfa98b7ceeacdc473512c94)
>
> 每个子智能体**独立工作**，只接触自己需要的上下文。总计：**9,000 个 token**。

> [tab] 交接
>
> **调用至少 7 次，约 14,000 个 token 或更多**
>
> ![交接跨领域请求：至少 7 次串行调用](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/multidomain-handoffs.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=7ede44260515e49ff1d0217f0030d66d)
>
> 交接模式**按顺序执行**，不能同时研究三种语言。不断增长的对话历史也会增加开销。总计：**约 14,000 个 token 或更多**。

> [tab] 技能
>
> **调用 3 次，约 15,000 个 token**
>
> ![技能跨领域请求：在累积上下文的情况下调用 3 次](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/multidomain-skills.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=2162584b6076aee83396760bc6de4cf4)
>
> 技能加载后，**每次后续调用都要处理这 6,000 个 token 的技能文档**。由于上下文隔离，子智能体处理的 token 总数少 67%。总计：**15,000 个 token**。

> [tab] 路由器
>
> **调用 5 次，约 9,000 个 token**
>
> ![路由器跨领域请求：并行执行共需调用 5 次](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/multidomain-router.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=ef11573bc65e5a2996d671bb3030ca6b)
>
> 路由器**使用大语言模型进行路由**，然后并行调用智能体。它与子智能体模式相似，但拥有显式的路由步骤。总计：**9,000 个 token**。

**主要结论**：对于跨领域任务，能并行执行的模式（子智能体、路由器）最有效率。技能模式调用次数更少，但上下文积累会推高 token 用量。交接在这里效率较低，因为它必须按顺序执行，无法利用并行工具调用同时查阅多个领域的信息。

### 汇总 {#summary}

以下是各模式在三个场景中的表现：

| 模式 | 单次请求 | 重复请求 | 跨领域请求 |
| - | :-: | :-: | :-: |
| [**子智能体**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents.md) | 4 次 | 8 次（4+4） | 5 次，9,000 个 token |
| [**交接**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/handoffs.md) | 3 次 | 5 次（3+2） | 至少 7 次，14,000 个 token 或更多 |
| [**技能**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills.md) | 3 次 | 5 次（3+2） | 3 次，15,000 个 token |
| [**路由器**](https://docs.langchain.com/oss/javascript/langchain/multi-agent/router.md) | 3 次 | 6 次（3+3） | 5 次，9,000 个 token |

**如何选择模式：**

| 优先优化的场景 | [子智能体](https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents.md) | [交接](https://docs.langchain.com/oss/javascript/langchain/multi-agent/handoffs.md) | [技能](https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills.md) | [路由器](https://docs.langchain.com/oss/javascript/langchain/multi-agent/router.md) |
| - | :-: | :-: | :-: | :-: |
| 单次请求 | | ✅ | ✅ | ✅ |
| 重复请求 | | ✅ | ✅ | |
| 并行执行 | ✅ | | | ✅ |
| 上下文较大的领域 | ✅ | | | ✅ |
| 简单、目标明确的任务 | | | ✅ | |

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你选用的智能体，实时获取解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/multi-agent/index.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
