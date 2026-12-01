---
title: "Middleware overview"
titleZh: "中间件概览"
descriptionZh: "在智能体执行的每一步控制和调整其行为。"
source: https://docs.langchain.com/oss/javascript/langchain/middleware/overview
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可先用索引查找相关页面。

# 中间件概览

> 在每一步控制和定制智能体的执行过程

中间件让你能更精确地控制智能体内部的行为，例如：

* 通过日志、分析和调试跟踪智能体行为。
* 调整提示词、[工具选择](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md#llm-tool-selector)和输出格式。
* 加入[重试](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md#tool-retry)、[回退](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md#model-fallback)和提前终止逻辑。
* 应用[频率限制](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md#model-call-limit)、安全约束和[个人身份信息检测](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md#pii-detection)。

把中间件传给 `createAgent` 即可启用：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import {
  createAgent,
  summarizationMiddleware,
  humanInTheLoopMiddleware,
} from "langchain";

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [...],
  middleware: [summarizationMiddleware, humanInTheLoopMiddleware],
});
```

## 智能体循环 {#the-agent-loop}

智能体核心循环先调用模型，让模型选择要执行的工具；模型不再调用工具时，循环结束：

![智能体的核心循环](/assets/diagrams/core_agent_loop.zh.svg)

中间件在这些步骤的前后提供钩子：

![中间件在智能体中的执行流程](/assets/diagrams/middleware-flow.zh.svg)

## 在 LangGraph 工作流中使用中间件 {#use-middleware-inside-a-langgraph-workflow}

中间件没有独立的运行时：钩子在 [`createAgent`](https://reference.langchain.com/javascript/langchain/index/createAgent) 返回的已编译 [LangGraph](https://docs.langchain.com/oss/javascript/langgraph/overview.md) 图内执行。你可以把整个智能体连同中间件一起作为节点或子图加入更大的 [StateGraph](https://reference.langchain.com/javascript/langchain-langgraph/index/StateGraph)，所有中间件钩子都照常执行。

当外部工作流比常规的「循环直到完成」更复杂时，可以采用这种模式。例如，先对输入分类，再路由到多个智能体之一；把工作拆分后并行执行；或在智能体调用之间加入确定性步骤。

`HumanInTheLoopMiddleware` 按每个工具的 `.name` 进行匹配。

键名与传给 `tool({...}, { name })` 的 `name` 一致。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { AgentState, createAgent, humanInTheLoopMiddleware } from "langchain";
import { StateGraph, START } from "@langchain/langgraph";

// Assumes readEmail, sendEmail, classifyNode, and route are defined elsewhere.
// readEmail / sendEmail are registered with name: "read_email" / "send_email".
const emailAgent = createAgent({
  model: "claude-sonnet-4-6",
  tools: [readEmail, sendEmail],
  middleware: [humanInTheLoopMiddleware({ interruptOn: { send_email: true } })],
});

const graph = new StateGraph(AgentState)
  .addNode("classify", classifyNode)
  .addNode("emailAgent", emailAgent)
  .addEdge(START, "classify")
  .addConditionalEdges("classify", route)
  .compile();
```

人工介入（HITL）中断、摘要、个人身份信息遮盖、重试和自定义钩子都会随智能体节点运行。若想了解完整的组合方式（包括将子图检查点保存器限定到单次调用还是整个线程），请参阅[使用子图](https://docs.langchain.com/oss/javascript/langgraph/use-subgraphs.md)。

## 其他资源 {#additional-resources}

<Card title="内置中间件" href="https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md" rich>
探索适用于常见场景的内置中间件。
</Card>

<Card title="自定义中间件" href="https://docs.langchain.com/oss/javascript/langchain/middleware/custom.md" rich>
借助钩子和装饰器构建自己的中间件。
</Card>

<Card title="中间件 API 参考" href="https://reference.langchain.com/python/langchain/middleware/" rich>
查看完整的中间件 API 参考。
</Card>

<Card title="中间件集成" href="https://docs.langchain.com/oss/javascript/integrations/middleware.md" rich>
了解 Anthropic、AWS、OpenAI 等提供商专用的中间件。
</Card>

<Card title="测试智能体" href="https://docs.langchain.com/oss/javascript/langchain/test.md" rich>
用 LangSmith 测试智能体。
</Card>

***

通过 MCP 将[这套文档](https://docs.langchain.com/use-these-docs.md)连接到你选用的智能体，即可实时查询。

在 [GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/middleware/overview.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
