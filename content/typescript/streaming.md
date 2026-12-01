---
title: "Streaming"
titleZh: "流式传输"
descriptionZh: "实时获取智能体运行过程中的更新。"
source: https://docs.langchain.com/oss/javascript/langchain/streaming
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可先用索引查找相关页面。

# 流式传输

> 实时获取智能体运行过程中的更新

> [!TIP]
>
> 新应用推荐采用[事件流](https://docs.langchain.com/oss/javascript/langchain/event-streaming.md)，即 LangChain v1.3 引入的类型化投影 API。事件流为消息、状态值、工具调用和子图等投影分别提供迭代器，你可以独立消费各个投影，无需根据 `streamMode` 判断每个数据片段的类型。

LangChain 的流式传输机制可以实时提供运行更新。

流式传输能改善基于 LLM 的应用的响应体验。在完整回答生成之前就逐步显示输出，尤其能减轻模型延迟对用户的影响。

## 概览 {#overview}

LangChain 的流式传输机制可以把智能体运行过程中的反馈实时提供给应用。

你可以使用 LangChain 流式传输：

* [**传输智能体进度**](#agent-progress)：每个智能体步骤结束后获取状态更新。
* [**传输 LLM 令牌**](#llm-tokens)：在语言模型生成令牌时逐步获取。
* [**传输思考或推理令牌**](#streaming-thinking-/-reasoning-tokens)：在模型生成推理内容时逐步获取。
* [**传输自定义更新**](#custom-updates)：发出用户自定义的信号，例如 `"Fetched 10/100 records"`。
* [**同时使用多种模式**](#stream-multiple-modes)：可选择 `updates`（智能体进度）、`messages`（LLM 令牌和元数据）或 `custom`（任意用户数据）。

更多端到端示例见下方的[常见模式](#common-patterns)。

## 支持的流模式 {#supported-stream-modes}

将以下一个或多个流模式以列表传给 [`stream`](https://reference.langchain.com/javascript/langchain-langgraph/index/CompiledStateGraph/stream) 方法：

| 模式 | 说明 |
| - | - |
| `updates` | 每个智能体步骤结束后传输状态更新。如果同一步中产生多个更新（例如运行了多个节点），则分别传输。 |
| `messages` | 从调用 LLM 的图节点传输 `(token, metadata)` 元组。 |
| `custom` | 通过流写入器传输图节点内部的自定义数据。 |

## 智能体进度 {#agent-progress}

调用 [`stream`](https://reference.langchain.com/javascript/langchain-langgraph/index/CompiledStateGraph/stream) 并设置 `streamMode: "updates"` 即可传输智能体进度。每个步骤结束后都会发出一个事件。

例如，当智能体调用一次工具时，你会依次看到以下更新：

* **LLM 节点**：包含工具调用请求的 [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage)。
* **工具节点**：包含执行结果的 [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage)。
* **LLM 节点**：最终的 AI 回复。

通过 `configurable` 传入 `thread_id`，就能将对话写入检查点，后续轮次可以接续同一段历史。`thread_id` 独立于 `streamMode`；还可以同时传入 `context`，供工具通过 `runtime.context` 读取单次运行的数据。

```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import { uuid7 } from "langsmith";
import { MemorySaver } from "@langchain/langgraph";
import z from "zod";

const getWeather = tool(
  async ({ city }) => {
    return `The weather in ${city} is always sunny!`;
  },
  {
    name: "get_weather",
    description: "Get weather for a given city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const agent = createAgent({
  model: "google:gemini-4-hydrogen",
  tools: [getWeather],
  checkpointer: new MemorySaver(),
});

const config = { configurable: { thread_id: uuid7() } };

const stream = await agent.streamEvents(
  { messages: [{ role: "user", content: "what is the weather in sf" }] },
  { ...config, version: "v3" },
);
await Promise.all([
  (async () => {
    for await (const message of stream.messages) {
      for await (const token of message.text) {
        process.stdout.write(token);
      }
    }
  })(),
  (async () => {
    for await (const call of stream.toolCalls) {
      console.log(`\nTool call: ${call.name}(${JSON.stringify(call.input)})`);
      console.log(`Tool result: ${await call.output}`);
    }
  })(),
]);

const finalState = await stream.output;
// Tool call: get_weather({"city":"San Francisco"})
// Tool result: [object ToolMessage]
// According to the data I have, the weather in San Francisco is always sunny! Would you like current conditions or a short forecast for today or the next few days?
```

```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import { uuid7 } from "langsmith";
import { MemorySaver } from "@langchain/langgraph";
import z from "zod";

const getWeather = tool(
  async ({ city }) => {
    return `The weather in ${city} is always sunny!`;
  },
  {
    name: "get_weather",
    description: "Get weather for a given city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const agent = createAgent({
  model: "openai:gpt-6.1-sol",
  tools: [getWeather],
  checkpointer: new MemorySaver(),
});

const config = { configurable: { thread_id: uuid7() } };

const stream = await agent.streamEvents(
  { messages: [{ role: "user", content: "what is the weather in sf" }] },
  { ...config, version: "v3" },
);
await Promise.all([
  (async () => {
    for await (const message of stream.messages) {
      for await (const token of message.text) {
        process.stdout.write(token);
      }
    }
  })(),
  (async () => {
    for await (const call of stream.toolCalls) {
      console.log(`\nTool call: ${call.name}(${JSON.stringify(call.input)})`);
      console.log(`Tool result: ${await call.output}`);
    }
  })(),
]);

const finalState = await stream.output;
// Tool call: get_weather({"city":"San Francisco"})
// Tool result: [object ToolMessage]
// According to the data I have, the weather in San Francisco is always sunny! Would you like current conditions or a short forecast for today or the next few days?
```

```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import { uuid7 } from "langsmith";
import { MemorySaver } from "@langchain/langgraph";
import z from "zod";

const getWeather = tool(
  async ({ city }) => {
    return `The weather in ${city} is always sunny!`;
  },
  {
    name: "get_weather",
    description: "Get weather for a given city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  tools: [getWeather],
  checkpointer: new MemorySaver(),
});

const config = { configurable: { thread_id: uuid7() } };

const stream = await agent.streamEvents(
  { messages: [{ role: "user", content: "what is the weather in sf" }] },
  { ...config, version: "v3" },
);
await Promise.all([
  (async () => {
    for await (const message of stream.messages) {
      for await (const token of message.text) {
        process.stdout.write(token);
      }
    }
  })(),
  (async () => {
    for await (const call of stream.toolCalls) {
      console.log(`\nTool call: ${call.name}(${JSON.stringify(call.input)})`);
      console.log(`Tool result: ${await call.output}`);
    }
  })(),
]);

const finalState = await stream.output;
// Tool call: get_weather({"city":"San Francisco"})
// Tool result: [object ToolMessage]
// According to the data I have, the weather in San Francisco is always sunny! Would you like current conditions or a short forecast for today or the next few days?
```

```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import { uuid7 } from "langsmith";
import { MemorySaver } from "@langchain/langgraph";
import z from "zod";

const getWeather = tool(
  async ({ city }) => {
    return `The weather in ${city} is always sunny!`;
  },
  {
    name: "get_weather",
    description: "Get weather for a given city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  tools: [getWeather],
  checkpointer: new MemorySaver(),
});

const config = { configurable: { thread_id: uuid7() } };

const stream = await agent.streamEvents(
  { messages: [{ role: "user", content: "what is the weather in sf" }] },
  { ...config, version: "v3" },
);
await Promise.all([
  (async () => {
    for await (const message of stream.messages) {
      for await (const token of message.text) {
        process.stdout.write(token);
      }
    }
  })(),
  (async () => {
    for await (const call of stream.toolCalls) {
      console.log(`\nTool call: ${call.name}(${JSON.stringify(call.input)})`);
      console.log(`Tool result: ${await call.output}`);
    }
  })(),
]);

const finalState = await stream.output;
// Tool call: get_weather({"city":"San Francisco"})
// Tool result: [object ToolMessage]
// According to the data I have, the weather in San Francisco is always sunny! Would you like current conditions or a short forecast for today or the next few days?
```

```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import { uuid7 } from "langsmith";
import { MemorySaver } from "@langchain/langgraph";
import z from "zod";

const getWeather = tool(
  async ({ city }) => {
    return `The weather in ${city} is always sunny!`;
  },
  {
    name: "get_weather",
    description: "Get weather for a given city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  tools: [getWeather],
  checkpointer: new MemorySaver(),
});

const config = { configurable: { thread_id: uuid7() } };

const stream = await agent.streamEvents(
  { messages: [{ role: "user", content: "what is the weather in sf" }] },
  { ...config, version: "v3" },
);
await Promise.all([
  (async () => {
    for await (const message of stream.messages) {
      for await (const token of message.text) {
        process.stdout.write(token);
      }
    }
  })(),
  (async () => {
    for await (const call of stream.toolCalls) {
      console.log(`\nTool call: ${call.name}(${JSON.stringify(call.input)})`);
      console.log(`Tool result: ${await call.output}`);
    }
  })(),
]);

const finalState = await stream.output;
// Tool call: get_weather({"city":"San Francisco"})
// Tool result: [object ToolMessage]
// According to the data I have, the weather in San Francisco is always sunny! Would you like current conditions or a short forecast for today or the next few days?
```

```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import { uuid7 } from "langsmith";
import { MemorySaver } from "@langchain/langgraph";
import z from "zod";

const getWeather = tool(
  async ({ city }) => {
    return `The weather in ${city} is always sunny!`;
  },
  {
    name: "get_weather",
    description: "Get weather for a given city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools: [getWeather],
  checkpointer: new MemorySaver(),
});

const config = { configurable: { thread_id: uuid7() } };

const stream = await agent.streamEvents(
  { messages: [{ role: "user", content: "what is the weather in sf" }] },
  { ...config, version: "v3" },
);
await Promise.all([
  (async () => {
    for await (const message of stream.messages) {
      for await (const token of message.text) {
        process.stdout.write(token);
      }
    }
  })(),
  (async () => {
    for await (const call of stream.toolCalls) {
      console.log(`\nTool call: ${call.name}(${JSON.stringify(call.input)})`);
      console.log(`Tool result: ${await call.output}`);
    }
  })(),
]);

const finalState = await stream.output;
// Tool call: get_weather({"city":"San Francisco"})
// Tool result: [object ToolMessage]
// According to the data I have, the weather in San Francisco is always sunny! Would you like current conditions or a short forecast for today or the next few days?
```

```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import { uuid7 } from "langsmith";
import { MemorySaver } from "@langchain/langgraph";
import z from "zod";

const getWeather = tool(
  async ({ city }) => {
    return `The weather in ${city} is always sunny!`;
  },
  {
    name: "get_weather",
    description: "Get weather for a given city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  tools: [getWeather],
  checkpointer: new MemorySaver(),
});

const config = { configurable: { thread_id: uuid7() } };

const stream = await agent.streamEvents(
  { messages: [{ role: "user", content: "what is the weather in sf" }] },
  { ...config, version: "v3" },
);
await Promise.all([
  (async () => {
    for await (const message of stream.messages) {
      for await (const token of message.text) {
        process.stdout.write(token);
      }
    }
  })(),
  (async () => {
    for await (const call of stream.toolCalls) {
      console.log(`\nTool call: ${call.name}(${JSON.stringify(call.input)})`);
      console.log(`Tool result: ${await call.output}`);
    }
  })(),
]);

const finalState = await stream.output;
// Tool call: get_weather({"city":"San Francisco"})
// Tool result: [object ToolMessage]
// According to the data I have, the weather in San Francisco is always sunny! Would you like current conditions or a short forecast for today or the next few days?
```

<Card title="查看示例追踪" href="https://smith.langchain.com/public/af521662-0974-433d-bc77-8eedf82863d2/r" rich>
打开此示例的公开 LangSmith 运行记录。
</Card>

> [!NOTE]
>
> 使用 `thread_id` 保存对话历史，需要为智能体配置[检查点保存器](https://docs.langchain.com/oss/javascript/langchain/long-term-memory.md)。[LangSmith Agent Server](https://docs.langchain.com/langsmith/agent-server.md#persistence) 会自动提供保存器。在本地需显式传入，例如 `createAgent({ ..., checkpointer: new MemorySaver() })`。为简洁起见，本页其余示例省略了 `thread_id`，但在生产环境中仍应传入。

## LLM 令牌 {#llm-tokens}

要在 LLM 生成令牌时逐步传输，请使用 `streamMode: "messages"`：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import z from "zod";
import { createAgent, tool } from "langchain";

const getWeather = tool(
    async ({ city }) => {
        return `The weather in ${city} is always sunny!`;
    },
    {
        name: "get_weather",
        description: "Get weather for a given city.",
        schema: z.object({
        city: z.string(),
        }),
    }
);

const agent = createAgent({
    model: "gpt-5.4-mini",
    tools: [getWeather],
});

for await (const [token, metadata] of await agent.stream(
    { messages: [{ role: "user", content: "what is the weather in sf" }] },
    { streamMode: "messages" }
)) {
    console.log(`node: ${metadata.langgraph_node}`);
    console.log(`content: ${JSON.stringify(token.contentBlocks, null, 2)}`);
}
```

> [!NOTE]
>
> **要把智能体作为父级 `StateGraph` 的节点吗？** [`createAgent`](https://reference.langchain.com/javascript/langchain/index/createAgent) 返回的是 `ReactAgent` 包装对象，添加为节点时请传入 `agent.graph`。设置 `subgraphs: true`，消息片段才会包含子图命名空间。请参阅[子图输出](https://docs.langchain.com/oss/javascript/langgraph/streaming.md#subgraph-outputs)。

## 自定义更新 {#custom-updates}

可以通过配置中的 `writer` 参数，在工具运行期间传输更新。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import z from "zod";
import { tool, createAgent } from "langchain";
import { LangGraphRunnableConfig } from "@langchain/langgraph";

const getWeather = tool(
    async (input, config: LangGraphRunnableConfig) => {
        // Stream any arbitrary data
        config.writer?.(`Looking up data for city: ${input.city}`);
        // ... fetch city data
        config.writer?.(`Acquired data for city: ${input.city}`);
        return `It's always sunny in ${input.city}!`;
    },
    {
        name: "get_weather",
        description: "Get weather for a given city.",
        schema: z.object({
        city: z.string().describe("The city to get weather for."),
        }),
    }
);

const agent = createAgent({
    model: "gpt-5.4-mini",
    tools: [getWeather],
});

for await (const chunk of await agent.stream(
    { messages: [{ role: "user", content: "what is the weather in sf" }] },
    { streamMode: "custom" }
)) {
    console.log(chunk);
}
```

```shell title="Output" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
Looking up data for city: San Francisco
Acquired data for city: San Francisco
```

> [!NOTE]
>
> 如果为工具添加了 `writer` 参数，要在 LangGraph 执行上下文之外调用该工具，就必须提供一个写入函数。

## 同时使用多种流模式 {#stream-multiple-modes}

将 `streamMode` 设为数组即可指定多种流模式：`streamMode: ["updates", "messages", "custom"]`。

流输出是 `[mode, chunk]` 元组，其中 `mode` 是流模式的名称，`chunk` 是该模式传输的数据。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import z from "zod";
import { tool, createAgent } from "langchain";
import { LangGraphRunnableConfig } from "@langchain/langgraph";

const getWeather = tool(
    async (input, config: LangGraphRunnableConfig) => {
        // Stream any arbitrary data
        config.writer?.(`Looking up data for city: ${input.city}`);
        // ... fetch city data
        config.writer?.(`Acquired data for city: ${input.city}`);
        return `It's always sunny in ${input.city}!`;
    },
    {
        name: "get_weather",
        description: "Get weather for a given city.",
        schema: z.object({
        city: z.string().describe("The city to get weather for."),
        }),
    }
);

const agent = createAgent({
    model: "gpt-5.4-mini",
    tools: [getWeather],
});

for await (const [streamMode, chunk] of await agent.stream(
    { messages: [{ role: "user", content: "what is the weather in sf" }] },
    { streamMode: ["updates", "messages", "custom"] }
)) {
    console.log(`${streamMode}: ${JSON.stringify(chunk, null, 2)}`);
}
```

## 常见模式 {#common-patterns}

以下示例展示流式传输的常见用法。

### 流式传输思考或推理令牌 {#streaming-thinking-/-reasoning-tokens}

有些模型会先在内部推理，再给出最终回答。筛选 `type` 为 `"reasoning"` 的[标准内容块](https://docs.langchain.com/oss/javascript/langchain/messages.md#standard-content-blocks)，可在生成思考或推理令牌时逐步获取。

> [!NOTE]
>
> 必须在模型上启用推理输出。
>
> 有关配置详情，请参阅[推理](https://docs.langchain.com/oss/javascript/langchain/models.md#reasoning)章节与[提供商的集成页面](https://docs.langchain.com/oss/javascript/integrations/providers/overview.md)。
>
> 若要快速确认模型是否支持推理，请查看 [models.dev](https://models.dev)。

要传输智能体的思考令牌，请使用 `streamMode: "messages"` 并筛选推理内容块。模型支持扩展思考时，可使用启用了该功能的模型实例，例如 `ChatAnthropic`：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import z from "zod";
import { createAgent, tool } from "langchain";
import { ChatAnthropic } from "@langchain/anthropic";

const getWeather = tool(
  async ({ city }) => {
    return `It's always sunny in ${city}!`;
  },
  {
    name: "get_weather",
    description: "Get weather for a given city.",
    schema: z.object({ city: z.string() }),
  },
);

const agent = createAgent({
  model: new ChatAnthropic({
    model: "claude-sonnet-4-6",
    thinking: { type: "enabled", budget_tokens: 5000 },
  }),
  tools: [getWeather],
});

const stream = await agent.streamEvents(
  { messages: [{ role: "user", content: "What is the weather in SF?" }] },
  { version: "v3" }, // [!code highlight]
);
for await (const message of stream.messages) {
  for await (const token of message.reasoning) {
    process.stdout.write(`[thinking] ${token}`);
  }
  for await (const token of message.text) {
    process.stdout.write(token);
  }
}
```

<Card title="查看示例追踪" href="https://smith.langchain.com/public/b1ae68c6-12fb-406c-91df-63364cf6dd7c/r" rich>
打开此示例的公开 LangSmith 运行记录。
</Card>

```shell title="Output" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
[thinking] The user is asking about the weather in San Francisco. I have a tool
[thinking]  available to get this information. Let me call the get_weather tool
[thinking]  with "San Francisco" as the city parameter.
The weather in San Francisco is: It's always sunny in San Francisco!
```

无论使用哪个模型提供商，用法都相同。LangChain 通过 [`contentBlocks`](https://docs.langchain.com/oss/javascript/langchain/messages#standard-content-blocks) 属性把提供商专有的格式（例如 Anthropic 的 `thinking` 块、OpenAI 的 `reasoning` 摘要）统一为标准 `"reasoning"` 内容块。

要不经过智能体而直接从聊天模型传输推理令牌，请参阅[聊天模型的流式传输](https://docs.langchain.com/oss/javascript/langchain/models.md#reasoning)。

## 禁用流式传输 {#disable-streaming}

在某些应用中，可能需要禁止指定模型逐令牌输出，例如：

* 在[多智能体](https://docs.langchain.com/oss/javascript/langchain/multi-agent.md)系统中控制哪些智能体可流式输出。
* 混合使用支持和不支持流式传输的模型。
* 部署到 [LangSmith](https://docs.langchain.com/langsmith/observability.md) 时，避免将某些模型的输出通过流发送到客户端。

初始化模型时设置 `streaming: false`。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { ChatOpenAI } from "@langchain/openai";

const model = new ChatOpenAI({
  model: "gpt-6.1-sol",
  streaming: false,  // [!code highlight]
});
```

> [!TIP]
>
> 部署至 LangSmith 时，在不希望输出通过流发送到客户端的模型上设置 `streaming: false`。请在部署前修改图的代码。

> [!NOTE]
>
> 并非所有聊天模型集成都支持 `streaming` 参数。如果模型不支持，请改用 `disableStreaming: true`。所有聊天模型均可通过基类使用这一参数。

更多详情见 [LangGraph 流式传输指南](https://docs.langchain.com/oss/javascript/langgraph/streaming.md#disable-streaming-for-specific-chat-models)。

## 相关文档 {#related}

* [前端流式传输](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md)：通过 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 构建支持实时智能体交互的 React 界面。
* [聊天模型的流式传输](https://docs.langchain.com/oss/javascript/langchain/models.md#stream)：不使用智能体或图，直接从聊天模型传输令牌。
* [聊天模型的推理](https://docs.langchain.com/oss/javascript/langchain/models.md#reasoning)：配置并读取聊天模型的推理输出。
* [标准内容块](https://docs.langchain.com/oss/javascript/langchain/messages.md#standard-content-blocks)：了解推理、文本等内容所用的统一块格式。
* [人工介入时的流式传输](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md#streaming-with-human-in-the-loop)：在处理人工审核中断的同时，传输智能体进度。
* [LangGraph 流式传输](https://docs.langchain.com/oss/javascript/langgraph/streaming.md)：了解 `values`、`debug` 等高级流模式和子图流式传输。

***

通过 MCP 将[这套文档](https://docs.langchain.com/use-these-docs.md)连接到你选用的智能体，即可实时查询。

在 [GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/streaming.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
