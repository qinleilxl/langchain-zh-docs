---
status: translated
---

# 多智能体（Multi-agent）

多智能体系统让各个专用组件协同完成复杂的工作流。但复杂任务并不一定需要多个智能体：一个 Agent（智能体）配上恰当的提示词和工具，必要时动态选择工具，也常能得到类似的结果。

> [!TIP]
> 需要内置的多智能体支持时，可选择 [Managed Deep Agents](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview)。它是基于 LangChain 的托管式智能体框架，内置[子智能体](/oss/python/deepagents/subagents)、[技能](/oss/python/deepagents/skills)、规划、虚拟文件系统和上下文管理。如果想使用同一框架并保留最大的灵活性，可以用 [Deep Agents](/oss/python/deepagents/overview) 自行托管，或者运行自定义的 [Agent Server](https://docs.langchain.com/langsmith/agent-server.md)。

## 为什么使用多智能体？ {#why-multi-agent}

开发者说自己需要「多智能体」时，通常在寻找以下一种或多种能力：

- **上下文管理（Context management）：** 提供专门知识，又不挤满模型的上下文窗口。如果上下文无限、延迟为零，当然可以把所有知识都放进一个提示词，但实际做不到，因此需要有选择地提供信息。
- **分布式开发（Distributed development）：** 让各团队独立开发、维护各自的能力，再按清楚的边界组合成更大的系统。
- **并行化（Parallelization）：** 把子任务交给专门的工作单元同时处理，从而更快得到结果。

这些模式尤其适合以下情况：单个智能体拥有太多[工具](/oss/python/langchain/tools)，难以选对；任务需要大量专门知识，比如很长的提示词和领域工具；或者需要强制限定步骤顺序，满足某些条件后才开放后续能力。

> [!TIP]
> 多智能体设计的核心是[上下文工程（Context engineering）](/oss/python/langchain/context-engineering)，也就是决定每个智能体能看到哪些信息。系统质量取决于能否让智能体拿到完成各自任务所需的数据。

## 常见模式（Patterns） {#patterns}

| 模式 | 工作方式 |
| - | - |
| [Subagents（子智能体）](/oss/python/langchain/multi-agent/subagents) | 主智能体把子智能体当作工具协调，所有路由都经过主智能体，由它决定何时调用哪个子智能体。 |
| [Handoffs（控制权交接）](/oss/python/langchain/multi-agent/handoffs) | 工具调用更新状态变量，触发路由或配置变化，从而切换智能体，或调整当前智能体的工具和提示词。 |
| [Skills（技能）](/oss/python/langchain/multi-agent/skills) | 按需加载专用提示词和知识。一个智能体一直负责整体任务，必要时从 Skill 中加载上下文。 |
| [Router（路由器）](/oss/python/langchain/multi-agent/router) | 路由步骤先对输入分类，再交给一个或多个专用智能体，最后汇总结果。 |
| [Custom workflow（自定义工作流）](/oss/python/langchain/multi-agent/custom-workflow) | 用 [LangGraph](/oss/python/langgraph/overview) 构建定制流程，混合确定性逻辑和智能体行为。其他模式也可以作为节点嵌入工作流。 |

### 选择适合的模式 {#choosing-a-pattern}

| 模式 | 分布式开发 | 并行执行 | 多跳调用 | 直接与用户交互 |
| - | :-: | :-: | :-: | :-: |
| [Subagents（子智能体）](/oss/python/langchain/multi-agent/subagents) | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐ |
| [Handoffs（控制权交接）](/oss/python/langchain/multi-agent/handoffs) | - | - | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| [Skills（技能）](/oss/python/langchain/multi-agent/skills) | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| [Router（路由器）](/oss/python/langchain/multi-agent/router) | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | - | ⭐⭐⭐ |

- **分布式开发：** 各团队能否独立维护组件？
- **并行执行：** 多个智能体能否同时执行？
- **多跳调用（Multi-hop）：** 能否连续调用多个子智能体？
- **直接与用户交互：** 子智能体能否直接和用户对话？

> [!TIP]
> 这些模式可以混用。比如，在 Subagents 架构中，某个工具可以调用自定义工作流或 Router；子智能体也可以通过 Skills 按需加载上下文。

### 图解（Visual overview） {#visual-overview}

> [tab] Subagents（子智能体）
>
> 主智能体把子智能体当作工具协调，所有路由都经过主智能体。
>
> ![主智能体协调子智能体](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/pattern-subagents.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=f924dde09057820b08f0c577e08fcfe7)

> [tab] Handoffs（控制权交接）
>
> 智能体通过工具调用交接控制权。每个智能体都可以继续交接，或直接回答用户。
>
> ![智能体通过工具调用交接](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/pattern-handoffs.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=57d935e6a8efab4afb3faa385113f4dd)

> [tab] Skills（技能）
>
> 同一个智能体保持控制权，按需加载专用提示词和领域知识。
>
> ![智能体按需加载技能](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/pattern-skills.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=119131d1f19be1f0c6fb1e30f080b427)

> [tab] Router（路由器）
>
> 路由步骤对输入分类，再交给专门的智能体，最终汇总结果。
>
> ![路由器将输入交给专用智能体](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/pattern-router.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=ceab32819240ba87f3a132357cc78b09)

> [!TIP]
> 用 [LangSmith](https://smith.langchain.com?utm_source=docs&utm_medium=cta&utm_campaign=langsmith-signup&utm_content=oss-langchain-multi-agent-index) 可以跟踪智能体之间的完整协作流程。可从[追踪快速开始](https://docs.langchain.com/langsmith/trace-with-langchain)入手。官方还建议配置 [LangSmith Engine](https://docs.langchain.com/langsmith/engine) 来监控追踪、发现问题并提出修复建议。

## 性能比较（Performance comparison） {#performance-comparison}

不同模式的延迟和成本不同。理解这些取舍，有助于根据实际需求选择模式。

**关键指标：**

- **模型调用次数：** LLM 的调用次数。调用越多，延迟通常越高（串行时尤其明显），单次请求的 API 成本也越高。
- **处理的 Token 数：** 所有调用一共消耗多少[上下文窗口](/oss/python/langchain/context-engineering)。Token 越多，处理成本越高，也更容易碰到上下文限制。

### 单次请求（One-shot request） {#one-shot-request}

> **用户：**「买咖啡。」

专用咖啡智能体或 Skill 可以调用 `buy_coffee` 工具。

| 模式 | 模型调用 | 推荐 |
| - | :-: | :-: |
| Subagents | 4 | |
| Handoffs | 3 | ✅ |
| Skills | 3 | ✅ |
| Router | 3 | ✅ |

> [tab] Subagents
> **4 次模型调用。**
> ![子智能体处理一次购买请求](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/oneshot-subagents.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=bd4eeef41d8870bfa887dd0aa97d0b79)

> [tab] Handoffs
> **3 次模型调用。**
> ![交接模式处理一次购买请求](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/oneshot-handoffs.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=42ec50519ff04f034050dc77cf869907)

> [tab] Skills
> **3 次模型调用。**
> ![技能模式处理一次购买请求](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/oneshot-skills.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=c8dbf69ed4509e30e5280e7e8a391dab)

> [tab] Router
> **3 次模型调用。**
> ![路由模式处理一次购买请求](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/oneshot-router.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=be5707931d3e520e3ae66af544f2cf2f)

**要点：** 在这个单次任务里，Handoffs、Skills 和 Router 最省调用，各需 3 次。Subagents 因为结果要返回主智能体，多一次调用，也换来了集中控制。

### 重复请求（Repeat request） {#repeat-request}

> **第 1 轮：**「买咖啡。」
>
> **第 2 轮：**「再买一次咖啡。」

用户在同一会话中重复请求。

| 模式 | 第 2 轮调用 | 累计调用 | 推荐 |
| - | :-: | :-: | :-: |
| Subagents | 4 | 8 | |
| Handoffs | 2 | 5 | ✅ |
| Skills | 2 | 5 | ✅ |
| Router | 3 | 6 | |

> [tab] Subagents
> **4 次调用，累计 8 次。**
> - 子智能体本身按无状态设计，每次调用都重新开始。
> - 主智能体有会话上下文，但子智能体每次都会启动新的上下文。隔离性好，代价是重复完整流程。

> [tab] Handoffs
> **2 次调用，累计 5 次。**
> - 咖啡智能体仍然保留第 1 轮的状态，可以直接调用工具再回答用户。
> - 无需再次交接，省 1 次调用。

> [tab] Skills
> **2 次调用，累计 5 次。**
> - 对话历史已经包含上一轮载入的 Skill 上下文，直接调用工具即可。
> - 不再加载 Skill，省 1 次调用。

> [tab] Router
> **3 次调用，累计 6 次。**
> - Router 不保存状态，每次请求都重新路由：路由一次、咖啡智能体调用工具一次、回答一次。
> - 可把 Router 封装成工具，再交给有状态的智能体来优化。

**要点：** 对重复请求，有状态模式的开销更低。示例中累计调用从 8 次降到 5 次，第二轮调用则从 4 次降到 2 次。Subagents 每轮维持同样的调用数，换取上下文隔离。

### 跨领域请求（Multi-domain request） {#multi-domain}

> **用户：**「比较用 Python、JavaScript 和 Rust 做 Web 开发。」

每种语言的智能体或 Skill 各带约 2,000 Token 的文档。各次工具调用可以并行发出。

| 模式 | 模型调用 | Token 数 | 推荐 |
| - | :-: | :-: | :-: |
| Subagents | 5 | 约 9K | ✅ |
| Handoffs | 7+ | 约 14K+ | |
| Skills | 3 | 约 15K | |
| Router | 5 | 约 9K | ✅ |

> [tab] Subagents
> **5 次调用，约 9K Token。**
> ![子智能体并行处理跨领域任务](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/multidomain-subagents.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=9cc5d2d46bfa98b7ceeacdc473512c94)
> 每个子智能体只接收与自己相关的上下文，彼此隔离。

> [tab] Handoffs
> **7 次或更多串行调用，约 14K 或更多 Token。**
> ![交接模式串行处理跨领域任务](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/multidomain-handoffs.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=7ede44260515e49ff1d0217f0030d66d)
> 各领域按顺序处理，不能在此例中同时查询。不断增长的对话历史也会增加开销。

> [tab] Skills
> **3 次调用，约 15K Token。**
> ![技能模式在同一上下文中处理跨领域任务](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/multidomain-skills.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=2162584b6076aee83396760bc6de4cf4)
> 加载以后，每次后续调用都要处理全部约 6K Token 的文档。原文在这里给出「少 67%」的说法；按表中合计 9K 对 15K 计算，约少 40%。

> [tab] Router
> **5 次调用，约 9K Token。**
> ![路由模式分发跨领域任务](https://mintcdn.com/langchain-5e9cc07a/CRpSg52QqwDx49Bw/oss/langchain/multi-agent/images/multidomain-router.png?fit=max\&auto=format\&n=CRpSg52QqwDx49Bw\&q=85\&s=ef11573bc65e5a2996d671bb3030ca6b)
> 先由 LLM 判断如何路由，再并行调用智能体。和 Subagents 类似，但有单独的路由步骤。

**要点：** 跨领域任务更适合 Subagents、Router 等可并行的方法。Skills 调用少，但随着上下文累积，Token 消耗更大。此处的 Handoffs 需要串行处理，无法同时向多个领域取信息。

### 总结（Summary） {#summary}

| 模式 | 单次请求 | 重复请求 | 跨领域请求 |
| - | :-: | :-: | :-: |
| Subagents | 4 次 | 8 次（4+4） | 5 次，9K Token |
| Handoffs | 3 次 | 5 次（3+2） | 7+ 次，14K+ Token |
| Skills | 3 次 | 5 次（3+2） | 3 次，15K Token |
| Router | 3 次 | 6 次（3+3） | 5 次，9K Token |

| 优化目标 | Subagents | Handoffs | Skills | Router |
| - | :-: | :-: | :-: | :-: |
| 单次请求 | | ✅ | ✅ | ✅ |
| 重复请求 | | ✅ | ✅ | |
| 并行执行 | ✅ | | | ✅ |
| 各领域上下文很大 | ✅ | | | ✅ |
| 简单、聚焦的任务 | | | ✅ | |

如需让智能体实时查询文档，可以通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs)。也可以[在 GitHub 上编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/multi-agent/index.mdx)或[报告问题](https://github.com/langchain-ai/docs/issues/new/choose)。
