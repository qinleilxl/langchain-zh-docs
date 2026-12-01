---
title: CreateAgentParams
kind: alias
source: https://reference.langchain.com/javascript/langchain/browser/CreateAgentParams
descriptionZh: "配置智能体使用的模型、工具、中间件及状态和输出格式。"
status: translated
qualifiedName: "langchain/browser/CreateAgentParams"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/types.ts#L571
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

配置智能体使用的模型、工具、中间件及状态和输出格式。

## 签名 {#signature}

```typescript
export type CreateAgentParams<
  StructuredResponseType extends Record<string, any> = Record<string, any>,
  TStateSchema extends StateDefinitionInit | undefined = undefined,
  ContextSchema extends AnyAnnotationRoot | InteropZodObject =
    AnyAnnotationRoot,
  ResponseFormatType = ResponseFormatInput<StructuredResponseType>,
> = {
  model: string | AgentLanguageModelLike;

  tools?: (ServerTool | ClientTool)[];

  systemPrompt?: string | SystemMessage;

  stateSchema?: TStateSchema;
  contextSchema?: ContextSchema;
  checkpointer?: BaseCheckpointSaver | boolean;
  store?: BaseStore;
  responseFormat?: ResponseFormatType;

  middleware?: readonly AnyAgentMiddleware[];

  name?: string;

  description?: string;

  includeAgentName?: "inline" | undefined;

  signal?: AbortSignal;

  version?: "v1" | "v2";

  streamTransformers?: ReadonlyArray<() => StreamTransformer<any>>;
};
```

传给 [`createAgent`](https://reference.langchain.com/javascript/langchain/browser/createAgent)。只有 `model` 必填。以下示例保留上游原文；其中部分片段使用旧版的 `llm`、`prompt` 或导入路径，实际使用时以本页签名为准。

## 属性 {#properties}

### `checkpointer` {#member-checkpointer-0}

类型：`BaseCheckpointSaver | boolean`。可选。用于持久保存智能体状态的检查点保存器。参见 [LangGraph 的持久化](https://docs.langchain.com/oss/javascript/langgraph/persistence)。

### `contextSchema` {#member-contextSchema-1}

类型：`ContextSchema`。可选。用 schema 为每次调用传入的上下文确定类型。中间件等可读到该上下文，它不会跨调用持久化。上游示例中的 `llm` 现为 `model`；可通过动态系统提示词中间件从上下文构造提示词。

```typescript
const agent = createAgent({
  llm: model,
  tools: [getWeather],
  contextSchema: z.object({
    capital: z.string(),
  }),
  prompt: (state, config) => {
    return [
      new SystemMessage(`You are a helpful assistant. The capital of France is ${config.context.capital}.`),
    ];
  },
});

const result = await agent.invoke({
  messages: [
    new SystemMessage("You are a helpful assistant."),
    new HumanMessage("What is the capital of France?"),
  ],
}, {
  context: {
    capital: "Paris",
  },
});
```

### `description` {#member-description-2}

类型：`string`。可选。智能体说明，可用于向负责协调的语言模型介绍该智能体。

### `includeAgentName` {#member-includeAgentName-3}

类型：`"inline"`。可选。控制协调模型如何看到智能体的名称。未设置时依赖提供商处理 `AIMessage.name`，上游说明中目前仅 OpenAI 支持。设为 `"inline"` 时，将名称和正文包装成类似 XML 的 `<name>agent_name</name><content>How can I help you?</content>`。

### `middleware` {#member-middleware-4}

类型：`readonly AnyAgentMiddleware[]`。可选。运行智能体时启用的中间件。每项可定义自己的状态 schema，并接入智能体生命周期。参见 [中间件指南](https://docs.langchain.com/oss/javascript/langchain/middleware)。

### `model` {#member-model-5}

类型：`string | AgentLanguageModelLike`。必填。可提供 LangChain 聊天模型实例或模型标识字符串。传入字符串时，框架按字符串指定的模型名称和提供商初始化模型。可在运行时通过中间件调整调用使用的模型和参数。

```typescript
const agent = createAgent({
  model: "anthropic:claude-3-7-sonnet-latest",
  // ...
});
```

```typescript
import { ChatOpenAI } from "@langchain/openai";
const agent = createAgent({
  model: new ChatOpenAI({ model: "gpt-4o" }),
  // ...
});
```

### `name` {#member-name-6}

类型：`string`。可选。智能体名称。

### `responseFormat` {#member-responseFormat-7}

类型：`ResponseFormatType`。可选。指定最终结构化输出的格式。可以传入 Zod schema、JSON Schema，或使用 [`providerStrategy`](https://reference.langchain.com/javascript/langchain/browser/providerStrategy) 和 [`toolStrategy`](https://reference.langchain.com/javascript/langchain/browser/toolStrategy) 等策略。配置后，从输出状态的 `structuredResponse` 读取结果。未配置时，默认没有结构化结果；中间件仍可在模型请求中动态启用它。使用哪种模型调用取决于实际策略，不应假定每次都在智能体循环结束后单独调用模型。

```typescript
const agent = createAgent({
  responseFormat: z.object({
    capital: z.string(),
  }),
  // ...
});
```

```typescript
const agent = createAgent({
  responseFormat: {
    type: "json_schema",
    schema: {
      type: "object",
      properties: {
        capital: { type: "string" },
      },
      required: ["capital"],
    },
  },
  // ...
});
```

```typescript
import { providerStrategy, toolStrategy } from "langchain";
const agent = createAgent({
  responseFormat: providerStrategy(
    z.object({
      capital: z.string(),
    })
  ),
  // or
  responseFormat: [
    toolStrategy({ ... }),
    toolStrategy({ ... }),
  ]
  // ...
});
```

### `signal` {#member-signal-8}

类型：`AbortSignal`。可选。用来取消整体运行的 `AbortSignal`。

### `stateSchema` {#member-stateSchema-9}

类型：`TStateSchema`。可选。定义可由钩子、中间件及工作流程访问和更新的自定义状态。使用检查点保存器时，状态可跨调用保留，适合保存对话历史、用户偏好等信息。上下文 `contextSchema` 不会跨次调用保存。上游片段中的 `prompt` 回调是旧式写法，此版本可在中间件中动态设置系统提示词。

```typescript
import { z } from "zod";
import { createAgent } from "@langchain/langgraph";

const agent = createAgent({
  model: "openai:gpt-4o",
  tools: [getWeather],
  stateSchema: z.object({
    userPreferences: z.object({
      temperatureUnit: z.enum(["celsius", "fahrenheit"]).default("celsius"),
      location: z.string().optional(),
    }).optional(),
    conversationCount: z.number().default(0),
  }),
  prompt: (state, config) => {
    const unit = state.userPreferences?.temperatureUnit || "celsius";
    return [
      new SystemMessage(`You are a helpful assistant. Use ${unit} for temperature.`),
    ];
  },
});

const result = await agent.invoke({
  messages: [
    new HumanMessage("What's the weather like?"),
  ],
  userPreferences: {
    temperatureUnit: "fahrenheit",
    location: "New York",
  },
  conversationCount: 1,
});
```

### `store` {#member-store-10}

类型：`BaseStore`。可选。供智能体使用的存储对象。跨会话的持久信息与用于保存会话状态的 `checkpointer` 不同，参见 [长期记忆存储](https://docs.langchain.com/oss/javascript/langgraph/memory#memory-storage)。

### `streamTransformers` {#member-streamTransformers-11}

类型：`ReadonlyArray<() => StreamTransformer<any>>`。可选。编译进图的流转换器工厂。每次调用 `streamEvents(..., { version: "v3" })` 时，先运行内置转换器（如工具调用和中间件事件），再运行配置在这里的转换器，最后运行本次调用传入的转换器。可通过 `run.extensions` 读取自定义流式投影。

```typescript
import { StreamChannel } from "@langchain/langgraph";

const costTracker = () => ({
  init: () => ({ cost: StreamChannel.remote<number>("cost") }),
  process(event) {
    // track token costs...
    return true;
  },
});

const agent = createAgent({
  model: "openai:gpt-4o",
  tools: [myTool],
  streamTransformers: [costTracker],
});

const run = await agent.streamEvents({ messages }, { version: "v3" });
for await (const c of run.extensions.cost) {
  console.log("cost delta:", c);
}
```

### `systemPrompt` {#member-systemPrompt-12}

类型：`string | SystemMessage`。可选。静态或通过模板字面量组装的简单提示词可传字符串，内部会转换为单个文本块。需要分块元数据或 Anthropic 的逐块缓存控制，例如 `cache_control: { type: "ephemeral" }`，可传入带内容块数组的 `SystemMessage`。也可直接使用已有代码产生的 `SystemMessage`。

```typescript
const agent = createAgent({
  model: "anthropic:claude-sonnet-4-5",
  systemPrompt: "You are a helpful assistant.",
  // ...
});
```

```typescript
const userRole = "premium";
const agent = createAgent({
  model: "anthropic:claude-sonnet-4-5",
  systemPrompt: `You are a helpful assistant for ${userRole} users.`,
  // ...
});
```

```typescript
import { SystemMessage } from "@langchain/core/messages";

const agent = createAgent({
  model: "anthropic:claude-sonnet-4-5",
  systemPrompt: new SystemMessage({
    content: [
      {
        type: "text",
        text: "You are a helpful assistant.",
      },
      {
        type: "text",
        text: "Today's date is 2024-06-01.",
        cache_control: { type: "ephemeral" },
      },
    ],
  }),
  // ...
});
```

```typescript
import { SystemMessage } from "@langchain/core/messages";

const agent = createAgent({
  model: "anthropic:claude-sonnet-4-5",
  systemPrompt: new SystemMessage("You are a helpful assistant."),
  // ...
});
```

### `tools` {#member-tools-13}

类型：`(ServerTool | ClientTool)[]`。可选。客户端或服务端工具列表。此版本的公开类型不接受直接传入 `ToolNode`，工具节点由智能体构建。

```typescript
import { tool } from "langchain";

const weatherTool = tool(() => "Sunny!", {
  name: "get_weather",
  description: "Get the weather for a location",
  schema: z.object({
    location: z.string().describe("The location to get weather for"),
  }),
});

const agent = createAgent({
  tools: [weatherTool],
  // ...
});
```

### `version` {#member-version-14}

类型：`"v1" | "v2"`。可选，默认 `"v2"`。这个选项控制工具调用的执行方式：

- `"v1"`：单个图节点处理包含全部工具调用的 `AIMessage`，并用 `Promise.all` 并发执行。适用于调用子图或较长异步操作且需要避免逐任务检查点写入使工具串行执行的情况。
- `"v2"`：通过 `Send` 将各工具调用分派为独立图任务。任务可并行调度，但涉及子图时，检查点写入可能使处理实际串行。需要逐工具检查点、故障隔离或单个工具中的 `interrupt()` 时使用此模式。

