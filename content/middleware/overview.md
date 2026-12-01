---
title: Middleware overview
titleZh: 中间件概览
source: https://docs.langchain.com/oss/python/langchain/middleware/overview
status: translated
---

> **文档索引**
> 在 [LangChain 文档索引](https://docs.langchain.com/llms.txt) 中查看完整的上游文档目录。

# Middleware overview（中间件概览）

> 在每个步骤控制和定制智能体的执行过程

Middleware（中间件）让你更细致地控制智能体内部的行为。常见用途包括：

- 记录日志、分析运行数据和调试，以跟踪智能体行为。
- 转换提示词、调整[工具选择](https://docs.langchain.com/oss/python/langchain/middleware/built-in#llm-tool-selector)和输出格式。
- 添加[重试](https://docs.langchain.com/oss/python/langchain/middleware/built-in#tool-retry)、[回退](https://docs.langchain.com/oss/python/langchain/middleware/built-in#model-fallback)和提前终止的逻辑。
- 实施[速率限制](https://docs.langchain.com/oss/python/langchain/middleware/built-in#model-call-limit)、护栏与[个人可识别信息（PII）检测](https://docs.langchain.com/oss/python/langchain/middleware/built-in#pii-detection)。

要添加中间件，将其传给 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import SummarizationMiddleware, HumanInTheLoopMiddleware

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[...],
    middleware=[
        SummarizationMiddleware(...),
        HumanInTheLoopMiddleware(...)
    ],
)
```

## The agent loop（智能体循环） {#the-agent-loop}

智能体的核心循环如下：调用模型，由模型选择要执行的工具；当模型不再调用工具时，循环结束。

![智能体的核心循环：模型可以调用工具后继续处理，也可以返回结果。](/assets/diagrams/core_agent_loop.zh.svg)

中间件在这些步骤前后提供钩子：

![中间件执行流程：可在智能体启动时、模型调用前后及智能体结束时执行钩子，并用包装式钩子包裹模型和工具调用。](/assets/diagrams/middleware-flow.zh.svg)

## Use middleware inside a LangGraph workflow（在 LangGraph 工作流中使用中间件） {#use-middleware-inside-a-langgraph-workflow}

中间件并非一个独立的运行时。钩子在已编译的 [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) 中运行，这张图由 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 返回。你可以把整个智能体连同中间件一起作为节点或子图嵌入更大的 [`StateGraph`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph)，所有中间件钩子仍会照常运行。

当外部流程比单纯的循环更复杂时，可使用这种方式。例如，先对输入分类，再将其路由到不同的智能体；并行分派工作；或以确定性的步骤串联多次智能体调用。

`HumanInTheLoopMiddleware` 按各工具的 `.name` 匹配。

使用 `@tool` 装饰的函数以函数名作为工具名，因此下例的键为 `"send_email"`。

```python
from langchain.agents import AgentState, create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langgraph.graph import START, StateGraph

# Assumes read_email, send_email, classify_node, and route are defined elsewhere.
email_agent = create_agent(
    model="claude-sonnet-4-6",
    tools=[read_email, send_email],
    middleware=[HumanInTheLoopMiddleware(interrupt_on={"send_email": True})],
)

graph = (
    StateGraph(AgentState)
    .add_node("classify", classify_node)
    .add_node("email_agent", email_agent)
    .add_edge(START, "classify")
    .add_conditional_edges("classify", route)
    .compile()
)
```

人工介入（HITL）中断、摘要、PII 遮盖、重试和任何自定义钩子都会随智能体节点一起运行。完整的组合方式见 [Use subgraphs（使用子图）](https://docs.langchain.com/oss/python/langgraph/use-subgraphs)，其中还介绍了如何将子图的检查点保存器设为按次调用或按线程运行。

## Additional resources（其他资源） {#additional-resources}

- [Built-in middleware（内置中间件）](https://docs.langchain.com/oss/python/langchain/middleware/built-in)：查看覆盖常见场景的内置中间件。
- [Custom middleware（自定义中间件）](https://docs.langchain.com/oss/python/langchain/middleware/custom)：用钩子和装饰器编写自己的中间件。

- [Middleware API reference（中间件 API 参考）](https://reference.langchain.com/python/langchain/middleware/)：查阅完整的中间件 API。
- [Middleware integrations（中间件集成）](https://docs.langchain.com/oss/python/integrations/middleware)：查找适用于 Anthropic、AWS、OpenAI 等提供商的专用中间件。

- [Testing agents（测试智能体）](https://docs.langchain.com/oss/python/langchain/test)：用 LangSmith 测试智能体。

---

通过 MCP（Model Context Protocol，模型上下文协议），可以将[这些文档接入](https://docs.langchain.com/use-these-docs)你选用的智能体，从而实时获得基于文档的回答。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/middleware/overview.mdx)，或[向上游提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
