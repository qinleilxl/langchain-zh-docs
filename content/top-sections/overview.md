---
descriptionZh: 用 LangChain、LangGraph、Deep Agents 或托管版构建智能体。根据你要控制的部分，选择合适的起点。
---

# 构建概览

LangChain 开源技术栈把智能体拆为几层：模型负责推理，工具连接外部能力，上下文和记忆提供任务所需的信息，运行框架则负责模型与工具之间的循环。你可以从已经组合好的智能体开始，也可以逐层替换自己需要控制的部分。本页以 Python 为主。

## 选择从哪里开始 {#choose-your-starting-point}

| 你的需求 | 对应工具 | 你主要负责什么 |
| --- | --- | --- |
| 想部署能处理复杂任务的智能体，不打算自己运维运行服务 | [Managed Deep Agents](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview) | 定义模型、指令、技能和工具；LangSmith 负责运行和部署 |
| 需要任务规划、子智能体和文件上下文，也希望自己掌握后端或部署 | [Deep Agents SDK](https://docs.langchain.com/oss/python/deepagents/overview) | 配置智能体及其文件、存储、权限和运行环境 |
| 希望用 Python 快速组合模型、工具和中间件 | [LangChain](https://docs.langchain.com/oss/python/langchain/overview) | 用 `create_agent` 构建基本的模型与工具循环 |
| 需要精确控制状态、分支、重试或者审批节点 | [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) | 定义状态、节点和边，并选择检查点与执行策略 |

这些选项可以搭配使用。例如，先用 LangChain 构建一个查询知识库的智能体，再将它作为 LangGraph 中的一个节点，和普通 Python 校验步骤一起编排。原型阶段可以从 [LangChain 快速开始](/docs/quickstart/) 入手。当流程开始需要中途暂停、跨步骤保存状态或安排多个节点时，再引入 LangGraph。

如果你只想在界面里配置和运行一个智能体，可参阅 [LangSmith Studio 的无代码构建指南（官方英文）](https://docs.langchain.com/langsmith/build-an-agent)。使用 Python 先把智能体跑起来之后，也可以查看 [Studio 中文指南](/docs/studio/)，了解如何交互调试和检查执行轨迹。

## 使用现成工具 {#ready-made-agents}

- 想在终端使用开源代码智能体，可以参阅 [Deep Agents Code 官方英文文档](https://docs.langchain.com/oss/deepagents/code/overview)。它基于 Deep Agents SDK，支持切换模型、配置技能，以及在需要时审批命令执行。
- 想把项目架构、常用命令和设计决策整理成可供编程智能体阅读的文档，可以使用 [OpenWiki](https://docs.langchain.com/oss/openwiki/overview)。

## 继续阅读 {#explore}

- [集成](https://docs.langchain.com/oss/python/integrations/providers/overview)：查找模型提供商、向量库和工具。
- [学习](https://docs.langchain.com/oss/python/learn)：按语义搜索、SQL、语音或多智能体等目标选教程。
- [参考](https://docs.langchain.com/oss/python/reference/overview)：查阅 Python 包和常用 API。
- [参与贡献](https://docs.langchain.com/oss/python/contributing/overview)：了解如何报告问题、修正文档或提交代码。
