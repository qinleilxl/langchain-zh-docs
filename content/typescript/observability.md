---
title: "LangSmith Observability"
titleZh: "LangSmith 可观测性"
source: https://docs.langchain.com/oss/javascript/langchain/observability
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# LangSmith 可观测性

用 LangChain 构建和运行智能体时，需要了解它们的行为：调用了哪些[工具](https://docs.langchain.com/oss/javascript/langchain/tools.md)、生成了哪些提示词，以及如何做出决策。通过 [`createAgent`](https://reference.langchain.com/javascript/langchain/index/createAgent) 创建的 LangChain 智能体自动支持 [LangSmith](https://docs.langchain.com/langsmith/observability.md) 追踪。LangSmith 用于记录、调试、评估和监控智能体的行为。

[*追踪记录（trace）*](https://docs.langchain.com/langsmith/observability-concepts.md#traces)会记录智能体的每个执行步骤，从最初的用户输入到最终回复，包括所有工具调用、模型交互和决策点。通过这些执行数据，你可以排查问题、评估智能体对不同输入的表现，并监控生产环境中的使用情况。

本指南介绍如何为 LangChain 智能体启用追踪，并使用 LangSmith 分析其执行过程。

## 前置条件 {#prerequisites}

开始前，请准备好以下内容：

* **LangSmith 账号**：在 [smith.langchain.com](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-observability) 免费注册或登录。
* **LangSmith API 密钥**：参见[创建 API 密钥](https://docs.langchain.com/langsmith/create-account-api-key.md)。

## 启用追踪 {#enable-tracing}

> [!NOTE]
>
> 首次发送追踪记录前，先[创建一个智能体](https://docs.langchain.com/langsmith/create-an-agent.md)。通过[智能体寻址](https://docs.langchain.com/langsmith/log-traces-to-agent.md)指定智能体标识符和环境。如果某项集成要求设置 `project_name`，请使用所选环境的 [`tracer_session_name`](https://docs.langchain.com/langsmith/create-an-agent#use-an-environment-project)。

所有 LangChain 智能体都支持 LangSmith 追踪。设置以下环境变量即可启用：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_AGENT_ID="<your-agent-id>"
export LANGSMITH_AGENT_ENVIRONMENT="local"
export LANGSMITH_TRACING=true
export LANGSMITH_API_KEY=<your-api-key>
```

## 快速开始 {#quickstart}

无需编写额外代码就能将追踪记录发送到 LangSmith。照常运行智能体代码即可：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent } from "langchain";

function sendEmail(to: string, subject: string, body: string): string {
    // ... email sending logic
    return `Email sent to ${to}`;
}

function searchWeb(query: string): string {
    // ... web search logic
    return `Search results for: ${query}`;
}

const agent = createAgent({
    model: "gpt-6.1-sol",
    tools: [sendEmail, searchWeb],
    systemPrompt: "You are a helpful assistant that can send emails and search the web."
});

// Run the agent - all steps will be traced automatically
const response = await agent.invoke({
    messages: [{ role: "user", content: "Search for the latest AI news and email a summary to john@example.com" }]
});
```

追踪记录会出现在设置时指定的位置。

## 选择性追踪 {#trace-selectively}

如果只想追踪个别调用或智能体的某些部分，可按 TypeScript 示例所示，通过回调传入 LangSmith 的 `LangChainTracer`：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { LangChainTracer } from "@langchain/core/tracers/tracer_langchain";

// This WILL be traced
const tracer = new LangChainTracer();
await agent.invoke(
  {
    messages: [{role: "user", content: "Send a test email to alice@example.com"}]
  },
  { callbacks: [tracer] }
);

// This will NOT be traced (if LANGSMITH_TRACING is not set)
await agent.invoke(
  {
    messages: [{role: "user", content: "Send another email"}]
  }
);
```

## 选择智能体与环境 {#select-an-agent-and-environment}

使用 `LANGSMITH_AGENT_ID` 和 `LANGSMITH_AGENT_ENVIRONMENT` 选择已注册的智能体及其环境。若要为每个请求单独指定目标，请在代码中传入智能体地址。参见[将追踪记录发送到智能体](https://docs.langchain.com/langsmith/log-traces-to-agent.md)。

如果某项集成要求设置 `project_name`，请使用所选环境的 [`tracer_session_name`](https://docs.langchain.com/langsmith/create-an-agent#use-an-environment-project)。

## 为追踪记录添加元数据 {#add-metadata-to-traces}

你可以为追踪记录添加自定义元数据和标签：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { LangChainTracer } from "@langchain/core/tracers/tracer_langchain";

const tracer = new LangChainTracer();
await agent.invoke(
  {
    messages: [{role: "user", content: "Send a test email to alice@example.com"}]
  },
  {
    tags: ["production", "email-assistant", "v1.0"],
    metadata: {
      userId: "user123",
      sessionId: "session456",
      environment: "production"
    }
  },
);

```

这些自定义元数据和标签将随追踪记录一起显示在 LangSmith 中。

> [!TIP]
>
> 若想了解如何用追踪记录调试、评估和监控智能体，参阅 [LangSmith 文档](https://docs.langchain.com/langsmith/observability.md)。

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/observability.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
