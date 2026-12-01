---
title: "LangGraph overview"
titleZh: "LangGraph 概览"
source: "https://docs.langchain.com/oss/python/langgraph/overview"
descriptionZh: "面向长时间运行、有状态智能体的底层编排框架和运行时"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# LangGraph 概览

> 面向长时间运行、有状态智能体的底层编排框架和运行时

LangGraph 是面向长时间运行、有状态智能体的底层编排框架和运行时。你可以用共享状态、节点和边把工作流定义为一张图，并在同一张图里组合确定性步骤与大语言模型驱动的步骤。

LangGraph 主要负责[持久执行](https://docs.langchain.com/oss/python/langgraph/persistence.md)、[流式输出](https://docs.langchain.com/oss/python/langgraph/streaming.md)和[人工介入](https://docs.langchain.com/oss/python/langgraph/interrupts.md)等编排能力。它不规定提示词应该怎么写，也不限定智能体的架构。

开始之前，先了解构成智能体的基本组件，尤其是[模型](https://docs.langchain.com/oss/python/langchain/models.md)和[工具](https://docs.langchain.com/oss/python/langchain/tools.md)。文档示例经常用 [LangChain](https://docs.langchain.com/oss/python/langchain/overview.md) 接入这些组件，但 LangGraph 不依赖 LangChain。

想先用更高层的智能体循环，可以从 [Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview.md) 或 LangChain 的[智能体](https://docs.langchain.com/oss/python/langchain/agents.md)入手。需要显式控制状态和控制流时，再用 LangGraph。

> [accordion] LangChain 各产品如何配合
>
>
> * [Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview.md) 是一个[智能体运行框架](https://docs.langchain.com/oss/python/concepts/products.md#agent-harnesses-like-the-deep-agents-sdk)，在 LangGraph 之上提供规划、子智能体、文件系统工具和上下文管理。
> * [LangChain](https://docs.langchain.com/oss/python/langchain/overview.md) 是智能体开发框架，为模型、工具和智能体循环提供抽象和集成。
> * [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview.md) 是编排运行时，提供持久执行、流式输出、人工介入和持久化。
> * [LangSmith](https://docs.langchain.com/langsmith/observability.md) 是跨框架的追踪、评估、提示词管理和部署平台。
> * [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md) 能发现 LangGraph 智能体追踪记录中的问题并提出修复建议。你可以在 Engine 标签页用建议的修复创建拉取请求。
> * [LangSmith Fleet](https://docs.langchain.com/langsmith/fleet/index.md) 是无代码智能体构建工具，提供模板、集成和日常自动化功能。
>
> 如需对比开源技术栈各部分，请参阅[框架、运行时和智能体运行框架](https://docs.langchain.com/oss/python/concepts/products.md)。

## 安装 {#install}

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install -U langgraph
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add langgraph
```

创建一张最简单的图：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import StateGraph, MessagesState, START, END

def mock_llm(state: MessagesState):
    return {"messages": [{"role": "ai", "content": "hello world"}]}

graph = StateGraph(MessagesState)
graph.add_node(mock_llm)
graph.add_edge(START, "mock_llm")
graph.add_edge("mock_llm", END)
graph = graph.compile()

graph.invoke({"messages": [{"role": "user", "content": "hi!"}]})
```

完整的计算器智能体示例见 [LangGraph 快速入门](https://docs.langchain.com/oss/python/langgraph/quickstart.md)。

## 核心能力 {#capabilities}

LangGraph 为有状态、长时间运行的工作流提供运行时基础组件。它不会封装提示词，也不强制采用固定的智能体架构。

* **确定性步骤与智能体步骤**：在同一张图中组合手写逻辑节点和模型驱动节点。
* [**持久化**](https://docs.langchain.com/oss/python/langgraph/persistence.md)：把状态保存到检查点，在失败或暂停后恢复执行。
* [**人工介入**](https://docs.langchain.com/oss/python/langgraph/interrupts.md)：暂停执行，查看或修改状态，然后继续。
* [**记忆**](https://docs.langchain.com/oss/python/concepts/memory.md)：保留线程内的短期状态，以及跨会话的长期记忆。
* [**流式输出**](https://docs.langchain.com/oss/python/langgraph/streaming.md)：图运行时持续输出词元、状态更新和其他事件。

## 集成、部署和可观测性 {#integrations-deployment-and-observability}

LangGraph 可以独立使用，也可以与其他 LangChain 产品搭配：

<Columns cols={3}>
<Card title="LangChain" href="https://docs.langchain.com/oss/python/langchain/overview" arrow cta="了解更多">

基于 LangGraph 构建的集成和智能体抽象。
</Card>

<Card title="LangSmith Agent Server" href="https://docs.langchain.com/langsmith/deployment" arrow cta="了解更多">

部署和扩展有状态智能体，并在 Studio 中以可视化方式创建原型。
</Card>

<Card title="LangSmith 可观测性" href="https://docs.langchain.com/langsmith/observability" arrow cta="了解更多">

追踪请求、评估输出并监控部署。
</Card>
</Columns>

## 另请参阅 {#see-also}

* [LangGraph 快速入门](https://docs.langchain.com/oss/python/langgraph/quickstart.md)
* [图 API 概览](https://docs.langchain.com/oss/python/langgraph/graph-api.md)
* [框架、运行时和智能体运行框架](https://docs.langchain.com/oss/python/concepts/products.md)
* [接入现有代码和其他框架](https://docs.langchain.com/langsmith/deploy-other-frameworks.md)，把非 LangGraph 智能体封装后交给 LangSmith Agent Server

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/overview.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
