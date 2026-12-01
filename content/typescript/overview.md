---
title: "LangChain overview"
titleZh: "LangChain 概览"
descriptionZh: "了解 LangChain 的 TypeScript 智能体运行框架，使用 createAgent 组合模型、工具、提示词和中间件。"
source: https://docs.langchain.com/oss/javascript/langchain/overview
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# LangChain 概览

> LangChain 提供 `createAgent`，一个精简而高度可配置的智能体运行框架（agent harness）。你可以组合模型、工具、提示词和中间件，构建适合实际用例的智能体。

**智能体（Agent）= 模型（Model）+ 运行框架（Harness）。** LangChain 的 `createAgent` 提供了一个精简而高度可配置的运行框架。运行框架涵盖模型循环之外的各个部分，包括提示词、工具和用于调整智能体行为的中间件。你可以从这些基本组件入手，只组合用例所需的功能。LangChain 支持 [OpenAI、Anthropic、Google 等供应商](https://docs.langchain.com/oss/javascript/integrations/providers/overview.md)。

> [!TIP]
>
> **如何选择 LangChain、LangGraph 和 Deep Agents**
>
> 如果想在生产环境运行智能体，又不想管理基础设施，可以从 [Managed Deep Agents](https://docs.langchain.com/langsmith/javascript/managed-deep-agents-overview.md) 入手。它自带上下文压缩、虚拟文件系统和子智能体等能力。如果既想使用同一个 Deep Agents 运行框架，又希望保留最大的灵活性，可以用 [Deep Agents SDK](https://docs.langchain.com/oss/javascript/deepagents/overview.md#self-host-with-the-sdk) 自行托管智能体，或运行自定义的 [Agent Server](https://docs.langchain.com/langsmith/agent-server.md)。Deep Agents 基于 [LangChain 智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md)构建，你也可以直接使用 LangChain 智能体。
>
> 如果需要能按用例和数据灵活调整的运行框架，请使用 [LangChain](https://docs.langchain.com/oss/javascript/langchain/agents.md) 的 `createAgent`。
>
> 如果需要把确定性工作流和由智能体决策的工作流结合起来，请使用底层编排框架 [LangGraph](https://docs.langchain.com/oss/javascript/langgraph/overview.md)。
>
> 可以用 [LangSmith](https://docs.langchain.com/langsmith/observability.md) 追踪、调试和评估用上述任一框架构建的智能体。请参阅[追踪快速入门](https://docs.langchain.com/langsmith/trace-with-langchain.md)完成设置。也建议设置 [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md)，让它监控追踪记录、发现问题并提出修复建议。

## 创建智能体 {#create-an-agent}

下面的示例演示如何用自定义工具创建一个简单的 LangChain 智能体。

**按模型提供商查看示例**

<details open>
<summary>OpenAI</summary>

```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
// First install: npm install langchain zod @langchain/openai
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

</details>

<details>
<summary>Google Gemini</summary>

```ts Google Gemini theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
// First install: npm install langchain zod @langchain/google
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "google:gemini-2.5-flash-lite",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

</details>

<details>
<summary>Claude (Anthropic)</summary>

```ts Claude (Anthropic) theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
// First install: npm install langchain zod @langchain/anthropic
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "claude-sonnet-4-6",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

</details>

<details>
<summary>OpenRouter</summary>

```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
// First install: npm install langchain zod @langchain/openrouter
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "openrouter:anthropic/claude-sonnet-4-6",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

</details>

<details>
<summary>Fireworks</summary>

```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
// First install: npm install langchain zod
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "fireworks:accounts/fireworks/models/qwen3p5-397b-a17b",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

</details>

<details>
<summary>Baseten</summary>

```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
// First install: npm install langchain zod
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

</details>

<details>
<summary>Ollama</summary>

```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
// First install: npm install langchain zod @langchain/ollama
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "ollama:devstral-2",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

</details>

<details>
<summary>Azure</summary>

```ts Azure theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
// First install: npm install langchain zod @langchain/openai
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "azure_openai:gpt-6.1-sol",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

</details>

<details>
<summary>AWS Bedrock</summary>

```ts AWS Bedrock theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
// First install: npm install langchain zod @langchain/aws
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "bedrock:gpt-6.1-sol",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

</details>

参阅[安装说明](https://docs.langchain.com/oss/javascript/langchain/install.md)和[快速入门指南](https://docs.langchain.com/oss/javascript/langchain/quickstart.md)，开始用 LangChain 构建自己的智能体和应用。

> [!TIP]
>
> 使用 [LangSmith](https://docs.langchain.com/langsmith/observability.md) 追踪请求、调试智能体行为和评估输出。设置 `LANGSMITH_TRACING=true` 和你的 API 密钥即可开始。

## 核心优势 {#core-benefits}

<CardGroup cols={2}>
<Card title="标准模型接口" href="https://docs.langchain.com/oss/javascript/langchain/models.md" icon="refresh" cta="了解更多" arrow rich>
通过同一套接口使用不同供应商的聊天模型、嵌入模型等。需求变化时，只需改动少量代码就能切换模型，让应用更易迁移。
</Card>
<Card title="高度可配置的运行框架" href="https://docs.langchain.com/oss/javascript/langchain/agents.md" icon="wand" cta="了解更多" arrow rich>
从精简的 `createAgent` 入手，用中间件逐步添加所需能力，例如安全护栏、重试、路由和自定义工具策略。
</Card>
<Card title="基于 LangGraph 构建" href="https://docs.langchain.com/oss/javascript/langgraph/overview.md" icon="langgraph" cta="了解更多" arrow rich>
LangChain 智能体构建于 LangGraph 之上，可以利用 LangGraph 的持久执行（durable execution）、人工介入（human-in-the-loop）和状态持久化等能力。
</Card>
<Card title="使用 LangSmith 调试" href="https://docs.langchain.com/langsmith/observability.md" icon="langsmith" cta="了解更多" arrow rich>
在同一处查看追踪记录、工具调用、状态转换和延迟。借助执行数据发现故障模式、评估质量，并改进智能体行为。
</Card>
</CardGroup>

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你使用的智能体，实时获得答案。

[在 GitHub 编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/overview.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
