---
descriptionZh: 按目标选择中文学习路线，从第一个 Python 智能体到检索、SQL、语音和多智能体工作流。
---

# 学习指南

这页按你想做出来的项目组织学习路线。如果你刚接触 LangChain，建议先跑通一个简单智能体，再按需学习检索、人工审批、长任务或显式的图编排。想比较产品，可以先看 [构建概览](https://docs.langchain.com/build-overview)。

## 第一个可运行的智能体 {#first-agent}

1. [安装 LangChain](/docs/install/)，选定一个模型提供商并在本地配置凭据。
2. 完成 [Python 快速开始](/docs/quickstart/)，发出一条请求，然后给智能体增加一个工具。
3. 对照 [模型](/docs/models/)、[工具](/docs/tools/) 和 [消息](/docs/messages/) 理解每次模型调用的输入和输出。
4. 用 [测试指南](/docs/test/index/) 验证关键行为，再用 [可观测性](/docs/observability/) 查看工具调用和执行轨迹。

## 按项目选择教程 {#tutorials}

| 我想做什么 | 从这里开始 |
| --- | --- |
| 在 PDF 或其他文档里按含义搜索 | [构建语义搜索引擎](/docs/knowledge-base/)，练习文档加载、切分、嵌入与检索 |
| 给智能体接入外部知识 | [Deep Agents 的检索策略](/docs/retrieval/)，比较直接读取文件和按需检索的适用场景 |
| 让智能体查询关系数据库 | [SQL 智能体](/docs/sql-agent/)，练习生成、检查和执行查询，并配置人工审核 |
| 做能听、能说的智能体 | [语音智能体](/docs/voice-agent/)，了解语音输入输出如何接入 Python 智能体 |
| 制作带任务规划与文件上下文的智能体 | [从零实现深度智能体](/docs/deep-agent-from-scratch/)与 [Deep Agents 概览](https://docs.langchain.com/oss/python/deepagents/overview) |
| 将智能体交给托管服务运行 | [Managed Deep Agents](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview)，从脚手架、本地测试一路走到部署 |
| 自己决定节点、共享状态和流转条件 | [LangGraph 入门](https://docs.langchain.com/oss/python/langgraph/overview)，先用纯 Python 节点跑一张图 |

如果你准备做多步骤调研，官方还提供 [研究智能体教程（英文）](https://docs.langchain.com/oss/python/deepagents/deep-research)，分别说明托管版与开源 SDK 的做法。

## 练习多智能体模式 {#multi-agent}

- [子智能体：个人助理](/docs/multi-agent/subagents-personal-assistant/)：让主智能体把各领域任务交给专门的助手并汇总结果。
- [交接：客户支持](/docs/multi-agent/handoffs-customer-support/)：根据对话状态切换下一步应遵守的指令与可用工具。
- [路由：知识库](/docs/multi-agent/router-knowledge-base/)：按问题选择检索来源，并合并多个来源的结果。
- [技能：SQL 助手](/docs/multi-agent/skills-sql-assistant/)：只在需要时加载专门的任务知识，避免上下文塞入无关内容。

## 补齐核心概念 {#conceptual-overviews}

- [架构与组件](/docs/component-architecture/)：先理解模型、消息、工具、智能体与运行时的关系。
- [上下文工程](/docs/context-engineering/)：决定每一次模型调用要看到哪些指令、事实和工具。
- [短期记忆](/docs/short-term-memory/)与[长期记忆](/docs/long-term-memory/)：区分线程内状态和跨会话信息。
- [人工介入](/docs/human-in-the-loop/)：在重要工具调用前暂停并等待审批。
- [LangChain Academy](/docs/academy/)：查看官方课程及进一步练习资源。
