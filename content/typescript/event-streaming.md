---
title: "Event streaming"
titleZh: "事件流"
descriptionZh: "实时获取 LangChain 智能体运行的更新。"
source: https://docs.langchain.com/oss/javascript/langchain/event-streaming
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可先用索引查找相关页面。

# 事件流

> 实时获取 LangChain 智能体运行的更新

LangChain 智能体基于 LangGraph，因此使用相同的流式传输机制，并为消息、工具调用、状态和自定义更新提供面向智能体的投影。

大多数应用和前端场景推荐通过 `streamEvents(..., { version: "v3" })` 使用**事件流（Event Streaming）**。它返回一个带类型化投影的运行对象，你可以独立消费每个投影，无需解析由流模式区分的元组。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  async ({ city }) => `It's always sunny in ${city}!`,
  {
    name: "get_weather",
    description: "Get weather for a city.",
    schema: z.object({ city: z.string() }),
  }
);

const agent = createAgent({
  model: "gpt-5-nano",
  tools: [getWeather],
});

const stream = await agent.streamEvents(
  { messages: [{ role: "user", content: "What is the weather in SF?" }] },
  { version: "v3" }
);

for await (const message of stream.messages) {
  for await (const delta of message.text) {
    process.stdout.write(delta);
  }
}

const finalState = await stream.output;
```

## 可以流式传输的内容 {#what-you-can-stream}

| 投影 | 用途 |
| - | - |
| `for await (const event of stream)` | 获取原始协议事件，包含完整事件封装，可访问所有通道。 |
| `stream.messages` | 模型消息流，每次 LLM 调用对应一个流。 |
| `message.text` | 消息的文本增量和最终文本。 |
| `message.reasoning` | 模型公开推理内容时，传输推理增量。 |
| `message.toolCalls` | 工具调用参数片段和最终的工具调用。 |
| `message.output` | 模型调用结束后的最终消息对象。 |
| `message.usage` | 提供商返回的令牌用量元数据。 |
| `stream.values` | 智能体状态快照。 |
| `stream.output` | 智能体的最终状态。 |
| `stream.subgraphs` | 嵌套图的运行，包括子智能体和普通子图。 |
| `stream.extensions` | 自定义转换器的投影。 |
| `stream.toolCalls` | 工具执行生命周期、输入、输出增量、最终输出和错误。 |

`stream.messages` 产生一系列消息流。每个流都提供 `.text`、`.reasoning`、`.toolCalls`、`.output` 和 `.usage`。可以异步迭代投影获取实时增量，也可以用 `await` 取得最终值。

## 智能体消息 {#agent-messages}

想获取每次 LLM 调用的模型输出时，请使用 `stream.messages`。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const stream = await agent.streamEvents(input, { version: "v3" });

for await (const message of stream.messages) {
  process.stdout.write(`[${message.node}] `);
  for await (const delta of message.text) {
    process.stdout.write(delta);
  }

  const fullMessage = await message.output;
  console.log(fullMessage.content);

  const usage = await message.usage;
  if (usage) {
    console.log(usage);
  }
}
```

`message.output` 返回最终的 AI 消息，其中包含提供商特有的内容块。在 TypeScript 中，如果只需要令牌数量或其他用量元数据，可以使用 `message.usage`；在 Python 中，则从 `message.output.usage_metadata` 读取。

## 推理内容 {#reasoning-content}

推理内容的结构和文本内容相同，但只有所选模型输出推理块时才会提供。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const stream = await agent.streamEvents(input, { version: "v3" });

for await (const message of stream.messages) {
  for await (const delta of message.reasoning) {
    process.stdout.write(`[thinking] ${delta}`);
  }

  for await (const delta of message.text) {
    process.stdout.write(delta);
  }
}
```

模型配置详情见[推理指南](https://docs.langchain.com/oss/javascript/langchain/models.md#reasoning)及对应提供商的集成页面。

## 工具调用 {#tool-calls}

有两个常用的工具调用投影：

* `message.toolCalls` 在模型生成工具调用时传输其参数片段。
* `stream.toolCalls` 在工具调用开始后传输执行生命周期事件。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const stream = await agent.streamEvents(input, { version: "v3" });

await Promise.all([
  (async () => {
    for await (const message of stream.messages) {
      for await (const chunk of message.toolCalls) {
        console.log("tool call chunk", chunk);
      }
    }
  })(),
  (async () => {
    for await (const call of stream.toolCalls) {
      console.log(call.name, call.input);
      console.log(await call.output, await call.error);
    }
  })(),
]);
```

## 流式传输子智能体 {#streaming-sub-agents}

当一个 `createAgent` 智能体调用另一个具名的 `createAgent` 智能体时（通常通过包装工具），内部智能体的事件会在嵌套命名空间中传输。传给 `createAgent` 的 `name` 可标识流中的内部智能体，便于按智能体筛选和标记。

具名子智能体会出现在专用的 `stream.subagents` 投影中。每个句柄都提供内部智能体自己的 `.messages`、`.toolCalls` 和 `.output`，以及 `.name`（传入的名称）、`.cause`（发起子智能体的工具调用）和嵌套的 `.subagents`。只有具名的 `createAgent` 运行会出现在这里，无需过滤普通子图。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import { z } from "zod";

const getWeather = tool(
  async ({ city }) => `It's always sunny in ${city}!`,
  { name: "get_weather", schema: z.object({ city: z.string() }) }
);

const weatherAgent = createAgent({
  model: "openai:gpt-6.1-sol",
  tools: [getWeather],
  name: "weather_agent",
});

const callWeather = tool(
  async ({ query }) => {
    const result = await weatherAgent.invoke({
      messages: [{ role: "user", content: query }],
    });
    return result.messages.at(-1)?.text ?? "";
  },
  { name: "call_weather", schema: z.object({ query: z.string() }) }
);

const supervisor = createAgent({
  model: "openai:gpt-6.1-sol",
  tools: [callWeather],
  name: "supervisor",
});

const stream = await supervisor.streamEvents(
  { messages: [{ role: "user", content: "What's the weather in Boston?" }] },
  { version: "v3" }
);

for await (const subagent of stream.subagents) {
  process.stdout.write(`${subagent.name}: `);
  for await (const message of subagent.messages) {
    for await (const token of message.text) {
      process.stdout.write(token);
    }
  }
  process.stdout.write("\n");
}
//Output: "weather_agent: The weather in Boston is sunny!"
```

由工具调用的普通 `StateGraph` 子图也会出现在 `stream.subgraphs` 中。编译图时传入 `name`，即可在子图对象的名称字段中获得对应标签。

`stream.subagents` 专门用于查看由 `createAgent` 创建的具名子智能体，`stream.subgraphs` 则涵盖所有嵌套图。请选择适合界面的投影。

## 状态和最终输出 {#state-and-final-output}

使用 `stream.values` 获取状态快照，使用 `stream.output` 获取智能体的最终状态。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const stream = await agent.streamEvents(input, { version: "v3" });

for await (const snapshot of stream.values) {
  console.log(snapshot);
}

const finalState = await stream.output;
```

## 多个投影 {#multiple-projections}

在 JavaScript 中，需要处理多个投影时，可以并行消费：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const stream = await agent.streamEvents(input, { version: "v3" });

await Promise.all([
  (async () => {
    for await (const message of stream.messages) {
      console.log(await message.text);
    }
  })(),
  (async () => {
    for await (const call of stream.toolCalls) {
      console.log(call.name, call.input);
    }
  })(),
]);
```

若要访问没有类型化投影的通道，或查看完整的事件封装，请迭代原始协议事件：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for await (const event of stream) {
  console.log(event.method, event.params.namespace, event.params.data);
}
```

## 自定义更新 {#custom-updates}

应用需要内置投影不提供的内容（例如检索进度、生成的文件或领域专用事件）时，可使用自定义流转换器。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const stream = await agent.streamEvents(input, {
  version: "v3",
  transformers: [toolActivityTransformer],
});

for await (const activity of stream.extensions.toolActivity) {
  console.log(activity);
}
```

### 在中间件上注册转换器 {#register-transformers-on-middleware}

> [!NOTE]
>
> 通过中间件注册转换器需要 `langchain@1.4.3` 或更高版本。

中间件可在声明钩子和工具时一并声明流转换器工厂。工厂的形式因语言而异：

把工厂组成的元组作为 `streamTransformers` 传给 `createMiddleware`。每个工厂的类型为 `() => StreamTransformer<any>`（无参数），在每个作用域中调用一次。每次调用都返回新的转换器，可以保持子图之间的隔离。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, createMiddleware } from "langchain";

const toolActivityMiddleware = createMiddleware({
  name: "ToolActivityMiddleware",
  streamTransformers: [toolActivityTransformer],
});

const agent = createAgent({
  model: "gpt-5-nano",
  tools: [getWeather],
  middleware: [toolActivityMiddleware],
});
```

编译时，`createAgent` 会把中间件注册的工厂与自身 `streamTransformers` 选项里的工厂合并。它们在已编译图中的最终顺序是：

1. 内置的 `ToolCallTransformer`。
2. 中间件注册的工厂，按中间件顺序排列。
3. 调用方通过 `createAgent` 提供的 `streamTransformers`。

这样，内置的工具调用投影排在消费方的转换器前面，调用方提供的转换器最后执行。

转换器接口约定见[构建自己的投影](https://docs.langchain.com/oss/javascript/langgraph/event-streaming.md#build-your-own-projection)。

## 相关文档 {#related}

* [流式传输](https://docs.langchain.com/oss/javascript/langchain/streaming.md)介绍底层 Pregel 流模式。
* [构建自己的投影](https://docs.langchain.com/oss/javascript/langgraph/event-streaming.md#build-your-own-projection)介绍如何编写应用专用的投影。
* [前端流式传输模式](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md)介绍基于流式状态的界面用例。

***

通过 MCP 将[这套文档](https://docs.langchain.com/use-these-docs.md)连接到你选用的智能体，即可实时查询。

在 [GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/event-streaming.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
