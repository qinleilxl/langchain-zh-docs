---
title: Agents
titleZh: 智能体
descriptionZh: 构建 LangChain 智能体：模型循环调用工具，直至完成任务；提示词、工具和中间件共同组成编排框架，决定智能体如何运行。
source: https://docs.langchain.com/oss/javascript/langchain/agents
status: translated
---

> **文档索引**
> 在 [LangChain 文档索引](https://docs.langchain.com/llms.txt) 中查看完整的上游文档目录。
> 可以先从索引中查找相关页面。

# 智能体

> 构建 LangChain 智能体：模型循环调用工具，直至完成任务；提示词、工具和中间件共同组成编排框架，决定智能体如何运行。

智能体（agent）由模型驱动。模型循环调用工具，直到完成给定的任务。

![智能体的核心循环：模型可以调用工具、接收观察结果并继续运行，也可以直接返回结果。](/assets/diagrams/core_agent_loop.zh.svg)

编排框架（harness）是围绕这一循环的所有组件，包括提示词、工具以及影响模型行为的中间件。

> [!NOTE]
>
> **智能体 = 模型 + 编排框架**
>
> 编排框架的任务是根据当前任务，在恰当的时机为模型提供恰当的上下文。

[`createAgent`](https://reference.langchain.com/javascript/langchain/index/createAgent) 提供了一个高度可配置的编排框架。最简用法如下：

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```ts
import { createAgent } from "langchain";

var agent = createAgent({ model: "google:gemini-4-hydrogen", tools });
```

</details>

<details>
<summary>OpenAI</summary>

```ts
import { createAgent } from "langchain";

var agent = createAgent({ model: "openai:gpt-6.1-sol", tools });
```

</details>

<details>
<summary>Anthropic</summary>

```ts
import { createAgent } from "langchain";

var agent = createAgent({ model: "anthropic:claude-sonnet-5", tools });
```

</details>

<details>
<summary>OpenRouter</summary>

```ts
import { createAgent } from "langchain";

var agent = createAgent({ model: "openrouter:z-ai/glm-5.2", tools });
```

</details>

<details>
<summary>Fireworks</summary>

```ts
import { createAgent } from "langchain";

var agent = createAgent({ model: "fireworks:accounts/fireworks/models/glm-5p2", tools });
```

</details>

<details>
<summary>Baseten</summary>

```ts
import { createAgent } from "langchain";

var agent = createAgent({ model: "baseten:zai-org/GLM-5.2", tools });
```

</details>

<details>
<summary>Ollama</summary>

```ts
import { createAgent } from "langchain";

var agent = createAgent({ model: "ollama:north-mini-code-1.0", tools });
```

</details>

在此基础上，可以通过 `model`、`tools` 和 `systemPrompt` 配置基本组件。需要更高级的功能时，可用[中间件](#configure-the-harness)扩展编排框架。

> [!TIP]
>
> [Managed Deep Agents（托管版 Deep Agents）](https://docs.langchain.com/langsmith/javascript/managed-deep-agents-overview) 基于这一编排框架，预先集成了规划、文件系统工具、子智能体和记忆等常用功能。如果希望沿用同一套 Deep Agents 编排框架并获得更大的灵活性，可以使用 [Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/overview) 自行托管智能体，或运行自定义的 [Agent Server（智能体服务器）](https://docs.langchain.com/langsmith/agent-server.md)。如果只需要自行配置一套更精简的编排框架，使用 `createAgent` 即可。

## 核心组件 {#core-components}

![智能体的模型与编排框架：模型位于中心，周围是记忆、技能、工具、上下文、子智能体和系统提示词。](/assets/diagrams/agent_model_harness.zh.svg)

### 模型 {#model}

要为智能体选择模型，可以传入模型标识字符串（`"provider:model"`），也可以传入已初始化的模型实例。有关参数、提供商配置和动态模型选择，请参阅[模型](https://docs.langchain.com/oss/javascript/langchain/models)。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```ts
import { createAgent } from "langchain";

var agent = createAgent({ model: "google:gemini-4-hydrogen", tools });
```

</details>

<details>
<summary>OpenAI</summary>

```ts
import { createAgent } from "langchain";

var agent = createAgent({ model: "openai:gpt-6.1-sol", tools });
```

</details>

<details>
<summary>Anthropic</summary>

```ts
import { createAgent } from "langchain";

var agent = createAgent({ model: "anthropic:claude-sonnet-5", tools });
```

</details>

<details>
<summary>OpenRouter</summary>

```ts
import { createAgent } from "langchain";

var agent = createAgent({ model: "openrouter:z-ai/glm-5.2", tools });
```

</details>

<details>
<summary>Fireworks</summary>

```ts
import { createAgent } from "langchain";

var agent = createAgent({ model: "fireworks:accounts/fireworks/models/glm-5p2", tools });
```

</details>

<details>
<summary>Baseten</summary>

```ts
import { createAgent } from "langchain";

var agent = createAgent({ model: "baseten:zai-org/GLM-5.2", tools });
```

</details>

<details>
<summary>Ollama</summary>

```ts
import { createAgent } from "langchain";

var agent = createAgent({ model: "ollama:north-mini-code-1.0", tools });
```

</details>

### 工具 {#tools}

通过 `tools` 参数为智能体提供工具。以下示例使用 `tool` 定义工具，再将工具传入 `createAgent`。有关工具定义、上下文访问和动态工具选择，请参阅[工具](https://docs.langchain.com/oss/javascript/langchain/tools)。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```ts
import { tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Results for: ${query}`, {
  name: "search",
  description: "Search for information",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({ model: "google:gemini-4-hydrogen", tools: [search] });
```

</details>

<details>
<summary>OpenAI</summary>

```ts
import { tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Results for: ${query}`, {
  name: "search",
  description: "Search for information",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({ model: "openai:gpt-6.1-sol", tools: [search] });
```

</details>

<details>
<summary>Anthropic</summary>

```ts
import { tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Results for: ${query}`, {
  name: "search",
  description: "Search for information",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({ model: "anthropic:claude-sonnet-5", tools: [search] });
```

</details>

<details>
<summary>OpenRouter</summary>

```ts
import { tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Results for: ${query}`, {
  name: "search",
  description: "Search for information",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({ model: "openrouter:z-ai/glm-5.2", tools: [search] });
```

</details>

<details>
<summary>Fireworks</summary>

```ts
import { tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Results for: ${query}`, {
  name: "search",
  description: "Search for information",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({ model: "fireworks:accounts/fireworks/models/glm-5p2", tools: [search] });
```

</details>

<details>
<summary>Baseten</summary>

```ts
import { tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Results for: ${query}`, {
  name: "search",
  description: "Search for information",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({ model: "baseten:zai-org/GLM-5.2", tools: [search] });
```

</details>

<details>
<summary>Ollama</summary>

```ts
import { tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Results for: ${query}`, {
  name: "search",
  description: "Search for information",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({ model: "ollama:north-mini-code-1.0", tools: [search] });
```

</details>

### 系统提示词 {#system-prompt}

系统提示词决定智能体如何处理任务。参数 `systemPrompt` 接受字符串或 `SystemMessage`。若要在运行时动态设置提示词，请使用[中间件](https://docs.langchain.com/oss/javascript/langchain/middleware)。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```ts
var agent = createAgent({
  model: "google:gemini-4-hydrogen",
  tools,
  systemPrompt: "You are a helpful assistant. Be concise and accurate.",
});
```

</details>

<details>
<summary>OpenAI</summary>

```ts
var agent = createAgent({
  model: "openai:gpt-6.1-sol",
  tools,
  systemPrompt: "You are a helpful assistant. Be concise and accurate.",
});
```

</details>

<details>
<summary>Anthropic</summary>

```ts
var agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  tools,
  systemPrompt: "You are a helpful assistant. Be concise and accurate.",
});
```

</details>

<details>
<summary>OpenRouter</summary>

```ts
var agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  tools,
  systemPrompt: "You are a helpful assistant. Be concise and accurate.",
});
```

</details>

<details>
<summary>Fireworks</summary>

```ts
var agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  tools,
  systemPrompt: "You are a helpful assistant. Be concise and accurate.",
});
```

</details>

<details>
<summary>Baseten</summary>

```ts
var agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools,
  systemPrompt: "You are a helpful assistant. Be concise and accurate.",
});
```

</details>

<details>
<summary>Ollama</summary>

```ts
var agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  tools,
  systemPrompt: "You are a helpful assistant. Be concise and accurate.",
});
```

</details>

### 结构化输出 {#structured-output}

通过 `responseFormat` 让智能体按指定的模式返回经过验证的结果。有关实现策略和示例，请参阅[结构化输出](https://docs.langchain.com/oss/javascript/langchain/structured-output)。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```ts
const Answer = z.object({ summary: z.string(), confidence: z.number() });

var agent = createAgent({
  model: "google:gemini-4-hydrogen",
  tools,
  responseFormat: Answer,
});
const result = await agent.invoke({
  messages: [{ role: "user", content: "Summarize AI trends" }],
});
result.structuredResponse; // { summary: ..., confidence: ... }
```

</details>

<details>
<summary>OpenAI</summary>

```ts
const Answer = z.object({ summary: z.string(), confidence: z.number() });

var agent = createAgent({
  model: "openai:gpt-6.1-sol",
  tools,
  responseFormat: Answer,
});
const result = await agent.invoke({
  messages: [{ role: "user", content: "Summarize AI trends" }],
});
result.structuredResponse; // { summary: ..., confidence: ... }
```

</details>

<details>
<summary>Anthropic</summary>

```ts
const Answer = z.object({ summary: z.string(), confidence: z.number() });

var agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  tools,
  responseFormat: Answer,
});
const result = await agent.invoke({
  messages: [{ role: "user", content: "Summarize AI trends" }],
});
result.structuredResponse; // { summary: ..., confidence: ... }
```

</details>

<details>
<summary>OpenRouter</summary>

```ts
const Answer = z.object({ summary: z.string(), confidence: z.number() });

var agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  tools,
  responseFormat: Answer,
});
const result = await agent.invoke({
  messages: [{ role: "user", content: "Summarize AI trends" }],
});
result.structuredResponse; // { summary: ..., confidence: ... }
```

</details>

<details>
<summary>Fireworks</summary>

```ts
const Answer = z.object({ summary: z.string(), confidence: z.number() });

var agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  tools,
  responseFormat: Answer,
});
const result = await agent.invoke({
  messages: [{ role: "user", content: "Summarize AI trends" }],
});
result.structuredResponse; // { summary: ..., confidence: ... }
```

</details>

<details>
<summary>Baseten</summary>

```ts
const Answer = z.object({ summary: z.string(), confidence: z.number() });

var agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools,
  responseFormat: Answer,
});
const result = await agent.invoke({
  messages: [{ role: "user", content: "Summarize AI trends" }],
});
result.structuredResponse; // { summary: ..., confidence: ... }
```

</details>

<details>
<summary>Ollama</summary>

```ts
const Answer = z.object({ summary: z.string(), confidence: z.number() });

var agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  tools,
  responseFormat: Answer,
});
const result = await agent.invoke({
  messages: [{ role: "user", content: "Summarize AI trends" }],
});
result.structuredResponse; // { summary: ..., confidence: ... }
```

</details>

### 智能体状态 {#agent-state}

每个智能体都通过 `AgentState` 对象管理执行上下文，其中保存当前对话历史以及工具和中间件所需的自定义字段。

它包含以下内置字段：

| 字段 | 类型 | 说明 |
| - | - | - |
| `messages` | `BaseMessage[]` | 当前线程的完整对话历史。该字段只追加新消息，不替换已有消息。 |

`AgentState` 也是所有节点式中间件钩子（例如 `beforeModel` 和 `afterModel`）接收的类型。钩子接收当前状态，可以返回一个更新对象，其中的字段会合并回状态。

要添加自定义字段，请在中间件中用 `stateSchema` 指定状态模式，可传入 `StateSchema` 或 Zod 对象：

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```ts
import { createAgent, createMiddleware } from "langchain";
import { StateSchema } from "@langchain/langgraph";
import * as z from "zod";

const MyState = new StateSchema({
  userId: z.string(),
  callCount: z.number().default(0),
});

const stateMiddleware = createMiddleware({
  name: "StateExtension",
  stateSchema: MyState, // [!code highlight]
});

const agent = createAgent({
  model: "google:gemini-4-hydrogen",
  tools: [],
  middleware: [stateMiddleware],
});
```

</details>

<details>
<summary>OpenAI</summary>

```ts
import { createAgent, createMiddleware } from "langchain";
import { StateSchema } from "@langchain/langgraph";
import * as z from "zod";

const MyState = new StateSchema({
  userId: z.string(),
  callCount: z.number().default(0),
});

const stateMiddleware = createMiddleware({
  name: "StateExtension",
  stateSchema: MyState, // [!code highlight]
});

const agent = createAgent({
  model: "openai:gpt-6.1-sol",
  tools: [],
  middleware: [stateMiddleware],
});
```

</details>

<details>
<summary>Anthropic</summary>

```ts
import { createAgent, createMiddleware } from "langchain";
import { StateSchema } from "@langchain/langgraph";
import * as z from "zod";

const MyState = new StateSchema({
  userId: z.string(),
  callCount: z.number().default(0),
});

const stateMiddleware = createMiddleware({
  name: "StateExtension",
  stateSchema: MyState, // [!code highlight]
});

const agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  tools: [],
  middleware: [stateMiddleware],
});
```

</details>

<details>
<summary>OpenRouter</summary>

```ts
import { createAgent, createMiddleware } from "langchain";
import { StateSchema } from "@langchain/langgraph";
import * as z from "zod";

const MyState = new StateSchema({
  userId: z.string(),
  callCount: z.number().default(0),
});

const stateMiddleware = createMiddleware({
  name: "StateExtension",
  stateSchema: MyState, // [!code highlight]
});

const agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  tools: [],
  middleware: [stateMiddleware],
});
```

</details>

<details>
<summary>Fireworks</summary>

```ts
import { createAgent, createMiddleware } from "langchain";
import { StateSchema } from "@langchain/langgraph";
import * as z from "zod";

const MyState = new StateSchema({
  userId: z.string(),
  callCount: z.number().default(0),
});

const stateMiddleware = createMiddleware({
  name: "StateExtension",
  stateSchema: MyState, // [!code highlight]
});

const agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  tools: [],
  middleware: [stateMiddleware],
});
```

</details>

<details>
<summary>Baseten</summary>

```ts
import { createAgent, createMiddleware } from "langchain";
import { StateSchema } from "@langchain/langgraph";
import * as z from "zod";

const MyState = new StateSchema({
  userId: z.string(),
  callCount: z.number().default(0),
});

const stateMiddleware = createMiddleware({
  name: "StateExtension",
  stateSchema: MyState, // [!code highlight]
});

const agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools: [],
  middleware: [stateMiddleware],
});
```

</details>

<details>
<summary>Ollama</summary>

```ts
import { createAgent, createMiddleware } from "langchain";
import { StateSchema } from "@langchain/langgraph";
import * as z from "zod";

const MyState = new StateSchema({
  userId: z.string(),
  callCount: z.number().default(0),
});

const stateMiddleware = createMiddleware({
  name: "StateExtension",
  stateSchema: MyState, // [!code highlight]
});

const agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  tools: [],
  middleware: [stateMiddleware],
});
```

</details>

有关完整说明、示例及中间件级的状态模式，请参阅[短期记忆](https://docs.langchain.com/oss/javascript/langchain/short-term-memory#customizing-agent-memory)和[自定义中间件](https://docs.langchain.com/oss/javascript/langchain/middleware/custom#state-updates)。

## 调用 {#invocation}

> [!TIP]
>
> 使用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-agents) 追踪智能体循环中的每一步、调试工具调用并评估输出。请按[追踪快速入门](https://docs.langchain.com/langsmith/trace-with-langchain)配置。也建议启用 [LangSmith Engine](https://docs.langchain.com/langsmith/engine)，它会监控追踪记录、发现问题并建议修复方案。

可以用一条消息调用智能体。底层会将其作为更新写入智能体的[状态（`State`）](https://docs.langchain.com/oss/javascript/langgraph/graph-api#state)。每个智能体的状态都包含一个[消息序列](https://docs.langchain.com/oss/javascript/langgraph/graph-api-state#messagesvalue)。调用时可同时传入新消息和 `thread_id`，便于保存并恢复对话历史：

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```ts
import { AIMessage } from "@langchain/core/messages";
import { uuid7 } from "langsmith";
import { createAgent } from "langchain";
import { MemorySaver } from "@langchain/langgraph";

const agent = createAgent({
  model: "google:gemini-4-hydrogen",
  tools: [],
  checkpointer: new MemorySaver(),
});

const config = { configurable: { thread_id: uuid7() } };

let result = await agent.invoke(
  {
    messages: [
      { role: "user", content: "What's the weather in San Francisco?" },
    ],
  },
  config,
);

// A follow-up turn on the same conversation: reuse the same thread_id to keep history
result = await agent.invoke(
  { messages: [{ role: "user", content: "What about tomorrow?" }] },
  config,
);
```

</details>

<details>
<summary>OpenAI</summary>

```ts
import { AIMessage } from "@langchain/core/messages";
import { uuid7 } from "langsmith";
import { createAgent } from "langchain";
import { MemorySaver } from "@langchain/langgraph";

const agent = createAgent({
  model: "openai:gpt-6.1-sol",
  tools: [],
  checkpointer: new MemorySaver(),
});

const config = { configurable: { thread_id: uuid7() } };

let result = await agent.invoke(
  {
    messages: [
      { role: "user", content: "What's the weather in San Francisco?" },
    ],
  },
  config,
);

// A follow-up turn on the same conversation: reuse the same thread_id to keep history
result = await agent.invoke(
  { messages: [{ role: "user", content: "What about tomorrow?" }] },
  config,
);
```

</details>

<details>
<summary>Anthropic</summary>

```ts
import { AIMessage } from "@langchain/core/messages";
import { uuid7 } from "langsmith";
import { createAgent } from "langchain";
import { MemorySaver } from "@langchain/langgraph";

const agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  tools: [],
  checkpointer: new MemorySaver(),
});

const config = { configurable: { thread_id: uuid7() } };

let result = await agent.invoke(
  {
    messages: [
      { role: "user", content: "What's the weather in San Francisco?" },
    ],
  },
  config,
);

// A follow-up turn on the same conversation: reuse the same thread_id to keep history
result = await agent.invoke(
  { messages: [{ role: "user", content: "What about tomorrow?" }] },
  config,
);
```

</details>

<details>
<summary>OpenRouter</summary>

```ts
import { AIMessage } from "@langchain/core/messages";
import { uuid7 } from "langsmith";
import { createAgent } from "langchain";
import { MemorySaver } from "@langchain/langgraph";

const agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  tools: [],
  checkpointer: new MemorySaver(),
});

const config = { configurable: { thread_id: uuid7() } };

let result = await agent.invoke(
  {
    messages: [
      { role: "user", content: "What's the weather in San Francisco?" },
    ],
  },
  config,
);

// A follow-up turn on the same conversation: reuse the same thread_id to keep history
result = await agent.invoke(
  { messages: [{ role: "user", content: "What about tomorrow?" }] },
  config,
);
```

</details>

<details>
<summary>Fireworks</summary>

```ts
import { AIMessage } from "@langchain/core/messages";
import { uuid7 } from "langsmith";
import { createAgent } from "langchain";
import { MemorySaver } from "@langchain/langgraph";

const agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  tools: [],
  checkpointer: new MemorySaver(),
});

const config = { configurable: { thread_id: uuid7() } };

let result = await agent.invoke(
  {
    messages: [
      { role: "user", content: "What's the weather in San Francisco?" },
    ],
  },
  config,
);

// A follow-up turn on the same conversation: reuse the same thread_id to keep history
result = await agent.invoke(
  { messages: [{ role: "user", content: "What about tomorrow?" }] },
  config,
);
```

</details>

<details>
<summary>Baseten</summary>

```ts
import { AIMessage } from "@langchain/core/messages";
import { uuid7 } from "langsmith";
import { createAgent } from "langchain";
import { MemorySaver } from "@langchain/langgraph";

const agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools: [],
  checkpointer: new MemorySaver(),
});

const config = { configurable: { thread_id: uuid7() } };

let result = await agent.invoke(
  {
    messages: [
      { role: "user", content: "What's the weather in San Francisco?" },
    ],
  },
  config,
);

// A follow-up turn on the same conversation: reuse the same thread_id to keep history
result = await agent.invoke(
  { messages: [{ role: "user", content: "What about tomorrow?" }] },
  config,
);
```

</details>

<details>
<summary>Ollama</summary>

```ts
import { AIMessage } from "@langchain/core/messages";
import { uuid7 } from "langsmith";
import { createAgent } from "langchain";
import { MemorySaver } from "@langchain/langgraph";

const agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  tools: [],
  checkpointer: new MemorySaver(),
});

const config = { configurable: { thread_id: uuid7() } };

let result = await agent.invoke(
  {
    messages: [
      { role: "user", content: "What's the weather in San Francisco?" },
    ],
  },
  config,
);

// A follow-up turn on the same conversation: reuse the same thread_id to keep history
result = await agent.invoke(
  { messages: [{ role: "user", content: "What about tomorrow?" }] },
  config,
);
```

</details>

> [查看示例追踪](https://smith.langchain.com/public/e99cc93b-774e-487e-a8c3-9d1cc544f972/r)
>
> 打开此示例的一次公开 LangSmith 运行记录。

> [!NOTE]
>
> 使用 `thread_id` 持久化对话历史，需要为智能体配置[检查点保存器](https://docs.langchain.com/oss/javascript/langchain/long-term-memory)。部署在 [LangSmith Agent Server](https://docs.langchain.com/langsmith/agent-server.md#persistence) 时会自动配置；在本地则需要显式传入，例如 `createAgent({ ..., checkpointer: new MemorySaver() })`。

如果还需要把每次运行的配置（例如用户 ID、API 密钥或功能开关）传给工具和中间件，可在调用配置中一起传入 `context`。用 `contextSchema` 定义数据结构，并通过 `runtime.context` 访问：

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```ts
import * as z from "zod";
import { uuid7 } from "langsmith";
import { AIMessage } from "@langchain/core/messages";
import { createAgent } from "langchain";
import { MemorySaver } from "@langchain/langgraph";

const contextSchema = z.object({
  user_id: z.string(),
});

const agent = createAgent({
  model: "google:gemini-4-hydrogen",
  tools: [],
  contextSchema,
  checkpointer: new MemorySaver(),
});

const result = await agent.invoke(
  {
    messages: [
      { role: "user", content: "What's the weather in San Francisco?" },
    ],
  },
  {
    configurable: { thread_id: uuid7() },
    context: { user_id: "user-123" },
  },
);
```

</details>

<details>
<summary>OpenAI</summary>

```ts
import * as z from "zod";
import { uuid7 } from "langsmith";
import { AIMessage } from "@langchain/core/messages";
import { createAgent } from "langchain";
import { MemorySaver } from "@langchain/langgraph";

const contextSchema = z.object({
  user_id: z.string(),
});

const agent = createAgent({
  model: "openai:gpt-6.1-sol",
  tools: [],
  contextSchema,
  checkpointer: new MemorySaver(),
});

const result = await agent.invoke(
  {
    messages: [
      { role: "user", content: "What's the weather in San Francisco?" },
    ],
  },
  {
    configurable: { thread_id: uuid7() },
    context: { user_id: "user-123" },
  },
);
```

</details>

<details>
<summary>Anthropic</summary>

```ts
import * as z from "zod";
import { uuid7 } from "langsmith";
import { AIMessage } from "@langchain/core/messages";
import { createAgent } from "langchain";
import { MemorySaver } from "@langchain/langgraph";

const contextSchema = z.object({
  user_id: z.string(),
});

const agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  tools: [],
  contextSchema,
  checkpointer: new MemorySaver(),
});

const result = await agent.invoke(
  {
    messages: [
      { role: "user", content: "What's the weather in San Francisco?" },
    ],
  },
  {
    configurable: { thread_id: uuid7() },
    context: { user_id: "user-123" },
  },
);
```

</details>

<details>
<summary>OpenRouter</summary>

```ts
import * as z from "zod";
import { uuid7 } from "langsmith";
import { AIMessage } from "@langchain/core/messages";
import { createAgent } from "langchain";
import { MemorySaver } from "@langchain/langgraph";

const contextSchema = z.object({
  user_id: z.string(),
});

const agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  tools: [],
  contextSchema,
  checkpointer: new MemorySaver(),
});

const result = await agent.invoke(
  {
    messages: [
      { role: "user", content: "What's the weather in San Francisco?" },
    ],
  },
  {
    configurable: { thread_id: uuid7() },
    context: { user_id: "user-123" },
  },
);
```

</details>

<details>
<summary>Fireworks</summary>

```ts
import * as z from "zod";
import { uuid7 } from "langsmith";
import { AIMessage } from "@langchain/core/messages";
import { createAgent } from "langchain";
import { MemorySaver } from "@langchain/langgraph";

const contextSchema = z.object({
  user_id: z.string(),
});

const agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  tools: [],
  contextSchema,
  checkpointer: new MemorySaver(),
});

const result = await agent.invoke(
  {
    messages: [
      { role: "user", content: "What's the weather in San Francisco?" },
    ],
  },
  {
    configurable: { thread_id: uuid7() },
    context: { user_id: "user-123" },
  },
);
```

</details>

<details>
<summary>Baseten</summary>

```ts
import * as z from "zod";
import { uuid7 } from "langsmith";
import { AIMessage } from "@langchain/core/messages";
import { createAgent } from "langchain";
import { MemorySaver } from "@langchain/langgraph";

const contextSchema = z.object({
  user_id: z.string(),
});

const agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools: [],
  contextSchema,
  checkpointer: new MemorySaver(),
});

const result = await agent.invoke(
  {
    messages: [
      { role: "user", content: "What's the weather in San Francisco?" },
    ],
  },
  {
    configurable: { thread_id: uuid7() },
    context: { user_id: "user-123" },
  },
);
```

</details>

<details>
<summary>Ollama</summary>

```ts
import * as z from "zod";
import { uuid7 } from "langsmith";
import { AIMessage } from "@langchain/core/messages";
import { createAgent } from "langchain";
import { MemorySaver } from "@langchain/langgraph";

const contextSchema = z.object({
  user_id: z.string(),
});

const agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  tools: [],
  contextSchema,
  checkpointer: new MemorySaver(),
});

const result = await agent.invoke(
  {
    messages: [
      { role: "user", content: "What's the weather in San Francisco?" },
    ],
  },
  {
    configurable: { thread_id: uuid7() },
    context: { user_id: "user-123" },
  },
);
```

</details>

> [查看示例追踪](https://smith.langchain.com/public/244a3b07-ca93-427b-9957-951b014454fb/r)
>
> 打开此示例的一次公开 LangSmith 运行记录。

`thread_id` 界定*对话*的范围（消息历史和检查点），而 `context` 携带工具和中间件在调用时读取的*单次运行*数据。两者通常一起传入。详见[工具上下文](https://docs.langchain.com/oss/javascript/langchain/tools#context)和[运行时](https://docs.langchain.com/oss/javascript/langchain/runtime)。

## 流式传输 {#streaming}

`invoke` 在运行结束时返回最终响应。如果智能体执行多次工具调用，用户往往需要在任务完成前看到进度。使用流式传输可以实时显示中间消息和工具活动。

```ts
const stream = await agent.streamEvents(
  {
    messages: [
      {
        role: "user",
        content: "Search for AI news and summarize the findings",
      },
    ],
  },
  { version: "v3" },
);

for await (const snapshot of stream.values) {
  // Each snapshot contains the full state at that point
  const latestMessage = snapshot.messages.at(-1);
  if (latestMessage?.content) {
    if (latestMessage.type === "human") {
      console.log(`User: ${latestMessage.content}`);
    } else if (latestMessage.type === "ai") {
      console.log(`Agent: ${latestMessage.content}`);
    }
  } else if (latestMessage?.tool_calls?.length) {
    const toolCallNames = latestMessage.tool_calls.map((tc) => tc.name);
    console.log(`Calling tools: ${toolCallNames.join(", ")}`);
  }
}
```

> [查看示例追踪](https://smith.langchain.com/public/4e0527e9-935e-4c1a-89bf-e7192be7d801/r)
>
> 打开此示例的一次公开 LangSmith 运行记录。

> [!TIP]
>
> 有关流式模式、事件类型和界面模式，请参阅[流式传输](https://docs.langchain.com/oss/javascript/langchain/streaming)。

## 配置编排框架 {#configure-the-harness}

`createAgent` 具有很强的扩展性。中间件是定制的基本单位：每个组件只负责一件事，在恰当的时机接入智能体循环，并能与其他组件自由组合。只需选用当前场景需要的中间件。

常见模式已经封装为内置中间件。其他需求可以通过[自定义中间件](https://docs.langchain.com/oss/javascript/langchain/middleware/custom)实现。

![按类别划分的智能体编排框架能力。](/assets/diagrams/agent_harness_capabilities.zh.svg)

智能体要处理复杂任务，需要几个方面的支持。中间件可提供以下能力：

<CardGroup cols={2}>
  <Card title="执行环境" icon="bolt" href="#execution-environment">
    工具、文件系统、沙箱和代码执行。
  </Card>
  <Card title="上下文管理" icon="database" href="#context-management">
    摘要、记忆、技能和提示词缓存。
  </Card>
  <Card title="规划与委派" icon="sitemap" href="#planning-and-delegation">
    使用待办清单和子智能体，实现并行、隔离的工作。
  </Card>
  <Card title="容错" icon="shield" href="#fault-tolerance">
    重试、回退和调用限制。
  </Card>
  <Card title="防护机制" icon="lock" href="#guardrails">
    个人身份信息（PII）检测和内容控制。
  </Card>
  <Card title="人工干预" icon="user" href="#steering">
    在执行影响重大的操作前，由人工审批。
  </Card>
</CardGroup>

> [!TIP]
>
> `createDeepAgent` 为长时间运行的编程和研究任务预先组装了这套组件，默认包含文件系统、摘要、子智能体和提示词缓存。有关完整配置，请参阅 [Deep Agents 编排框架](https://docs.langchain.com/oss/javascript/deepagents/harness)。

### 执行环境 {#execution-environment}

当智能体能够实际采取行动，而不仅仅是生成文字时，它尤其有用。执行环境为智能体提供一个工作空间：有可调用的工具，有能在不同轮次读写文件的文件系统，也可以运行脚本和 Shell 命令。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```ts
import { createAgent } from "langchain";
import { createFilesystemMiddleware, StateBackend } from "deepagents";

var agent = createAgent({
  model: "google:gemini-4-hydrogen",
  tools: [search],
  middleware: [createFilesystemMiddleware({ backend: new StateBackend() })],
});
```

</details>

<details>
<summary>OpenAI</summary>

```ts
import { createAgent } from "langchain";
import { createFilesystemMiddleware, StateBackend } from "deepagents";

var agent = createAgent({
  model: "openai:gpt-6.1-sol",
  tools: [search],
  middleware: [createFilesystemMiddleware({ backend: new StateBackend() })],
});
```

</details>

<details>
<summary>Anthropic</summary>

```ts
import { createAgent } from "langchain";
import { createFilesystemMiddleware, StateBackend } from "deepagents";

var agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  tools: [search],
  middleware: [createFilesystemMiddleware({ backend: new StateBackend() })],
});
```

</details>

<details>
<summary>OpenRouter</summary>

```ts
import { createAgent } from "langchain";
import { createFilesystemMiddleware, StateBackend } from "deepagents";

var agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  tools: [search],
  middleware: [createFilesystemMiddleware({ backend: new StateBackend() })],
});
```

</details>

<details>
<summary>Fireworks</summary>

```ts
import { createAgent } from "langchain";
import { createFilesystemMiddleware, StateBackend } from "deepagents";

var agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  tools: [search],
  middleware: [createFilesystemMiddleware({ backend: new StateBackend() })],
});
```

</details>

<details>
<summary>Baseten</summary>

```ts
import { createAgent } from "langchain";
import { createFilesystemMiddleware, StateBackend } from "deepagents";

var agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools: [search],
  middleware: [createFilesystemMiddleware({ backend: new StateBackend() })],
});
```

</details>

<details>
<summary>Ollama</summary>

```ts
import { createAgent } from "langchain";
import { createFilesystemMiddleware, StateBackend } from "deepagents";

var agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  tools: [search],
  middleware: [createFilesystemMiddleware({ backend: new StateBackend() })],
});
```

</details>

另请参阅 [`createFilesystemMiddleware`](https://reference.langchain.com/javascript/deepagents/middleware/createFilesystemMiddleware)、[沙箱](https://docs.langchain.com/oss/javascript/deepagents/sandboxes)和[解释器](https://docs.langchain.com/oss/javascript/deepagents/interpreters)。

> [!NOTE]
>
> 此示例从 `deepagents` 软件包导入组件。可以用以下方式安装：
>
> > [tab] npm
> >
> > ```bash
> > npm install deepagents
> > ```
>
> > [tab] yarn
> >
> > ```bash
> > yarn add deepagents
> > ```
>
> > [tab] pnpm
> >
> > ```bash
> > pnpm add deepagents
> > ```

### 上下文管理 {#context-management}

每次调用模型时，上下文窗口的大小都是有限的。随着智能体运行，对话历史、工具结果和中间步骤会不断占用窗口空间。摘要会在窗口填满前压缩历史；记忆会在启动时加载持久保存的指令，让知识在多个会话间延续；技能则按需提供领域知识，无须一开始就加载全部内容。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```ts
import { createAgent } from "langchain";
import {
  StateBackend,
  createFilesystemMiddleware,
  createSkillsMiddleware,
  createSummarizationMiddleware,
} from "deepagents";

var backend = new StateBackend();
const model = "google:gemini-4-hydrogen";

var agent = createAgent({
  model,
  tools: [search],
  middleware: [
    createFilesystemMiddleware({ backend }),
    createSummarizationMiddleware({ model, backend }),
    createSkillsMiddleware({ backend, sources: ["./skills/"] }),
  ],
});
```

</details>

<details>
<summary>OpenAI</summary>

```ts
import { createAgent } from "langchain";
import {
  StateBackend,
  createFilesystemMiddleware,
  createSkillsMiddleware,
  createSummarizationMiddleware,
} from "deepagents";

var backend = new StateBackend();
const model = "openai:gpt-6.1-sol";

var agent = createAgent({
  model,
  tools: [search],
  middleware: [
    createFilesystemMiddleware({ backend }),
    createSummarizationMiddleware({ model, backend }),
    createSkillsMiddleware({ backend, sources: ["./skills/"] }),
  ],
});
```

</details>

<details>
<summary>Anthropic</summary>

```ts
import { createAgent } from "langchain";
import {
  StateBackend,
  createFilesystemMiddleware,
  createSkillsMiddleware,
  createSummarizationMiddleware,
} from "deepagents";

var backend = new StateBackend();
const model = "anthropic:claude-sonnet-5";

var agent = createAgent({
  model,
  tools: [search],
  middleware: [
    createFilesystemMiddleware({ backend }),
    createSummarizationMiddleware({ model, backend }),
    createSkillsMiddleware({ backend, sources: ["./skills/"] }),
  ],
});
```

</details>

<details>
<summary>OpenRouter</summary>

```ts
import { createAgent } from "langchain";
import {
  StateBackend,
  createFilesystemMiddleware,
  createSkillsMiddleware,
  createSummarizationMiddleware,
} from "deepagents";

var backend = new StateBackend();
const model = "openrouter:z-ai/glm-5.2";

var agent = createAgent({
  model,
  tools: [search],
  middleware: [
    createFilesystemMiddleware({ backend }),
    createSummarizationMiddleware({ model, backend }),
    createSkillsMiddleware({ backend, sources: ["./skills/"] }),
  ],
});
```

</details>

<details>
<summary>Fireworks</summary>

```ts
import { createAgent } from "langchain";
import {
  StateBackend,
  createFilesystemMiddleware,
  createSkillsMiddleware,
  createSummarizationMiddleware,
} from "deepagents";

var backend = new StateBackend();
const model = "fireworks:accounts/fireworks/models/glm-5p2";

var agent = createAgent({
  model,
  tools: [search],
  middleware: [
    createFilesystemMiddleware({ backend }),
    createSummarizationMiddleware({ model, backend }),
    createSkillsMiddleware({ backend, sources: ["./skills/"] }),
  ],
});
```

</details>

<details>
<summary>Baseten</summary>

```ts
import { createAgent } from "langchain";
import {
  StateBackend,
  createFilesystemMiddleware,
  createSkillsMiddleware,
  createSummarizationMiddleware,
} from "deepagents";

var backend = new StateBackend();
const model = "baseten:zai-org/GLM-5.2";

var agent = createAgent({
  model,
  tools: [search],
  middleware: [
    createFilesystemMiddleware({ backend }),
    createSummarizationMiddleware({ model, backend }),
    createSkillsMiddleware({ backend, sources: ["./skills/"] }),
  ],
});
```

</details>

<details>
<summary>Ollama</summary>

```ts
import { createAgent } from "langchain";
import {
  StateBackend,
  createFilesystemMiddleware,
  createSkillsMiddleware,
  createSummarizationMiddleware,
} from "deepagents";

var backend = new StateBackend();
const model = "ollama:north-mini-code-1.0";

var agent = createAgent({
  model,
  tools: [search],
  middleware: [
    createFilesystemMiddleware({ backend }),
    createSummarizationMiddleware({ model, backend }),
    createSkillsMiddleware({ backend, sources: ["./skills/"] }),
  ],
});
```

</details>

另请参阅 [`summarizationMiddleware`](https://reference.langchain.com/javascript/langchain/index/summarizationMiddleware)、[`createMemoryMiddleware`](https://reference.langchain.com/javascript/deepagents/middleware/createMemoryMiddleware)、[技能](https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills)和[上下文工程](https://docs.langchain.com/oss/javascript/deepagents/context-engineering)。

> [!NOTE]
>
> 此示例从 `deepagents` 软件包导入组件。可以用以下方式安装：
>
> > [tab] npm
> >
> > ```bash
> > npm install deepagents
> > ```
>
> > [tab] yarn
> >
> > ```bash
> > yarn add deepagents
> > ```
>
> > [tab] pnpm
> >
> > ```bash
> > pnpm add deepagents
> > ```

### 规划与委派 {#planning-and-delegation}

复杂任务往往超出一个上下文窗口能处理的范围。主智能体可以拆分任务，把各部分交给在独立上下文中运行的子智能体，自己专注于协调。这样既能并行处理任务，也能避免让中间细节挤占主智能体的上下文。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```ts
import { createAgent, todoListMiddleware, tool } from "langchain";
import {
  createFilesystemMiddleware,
  createSubAgentMiddleware,
  StateBackend,
} from "deepagents";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var backend = new StateBackend();

var agent = createAgent({
  model: "google:gemini-4-hydrogen",
  tools: [search],
  middleware: [
    createFilesystemMiddleware({ backend }),
    todoListMiddleware(),
    createSubAgentMiddleware({
      defaultModel: "anthropic:claude-sonnet-4-6",
      defaultTools: [],
      subagents: [
        {
          name: "researcher",
          description: "Searches and returns a structured summary.",
          systemPrompt:
            "Use the search tool to research the question and summarize key points.",
          tools: [search],
          model: "google:gemini-4-hydrogen",
          middleware: [],
        },
      ],
    }),
  ],
});
```

</details>

<details>
<summary>OpenAI</summary>

```ts
import { createAgent, todoListMiddleware, tool } from "langchain";
import {
  createFilesystemMiddleware,
  createSubAgentMiddleware,
  StateBackend,
} from "deepagents";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var backend = new StateBackend();

var agent = createAgent({
  model: "openai:gpt-6.1-sol",
  tools: [search],
  middleware: [
    createFilesystemMiddleware({ backend }),
    todoListMiddleware(),
    createSubAgentMiddleware({
      defaultModel: "anthropic:claude-sonnet-4-6",
      defaultTools: [],
      subagents: [
        {
          name: "researcher",
          description: "Searches and returns a structured summary.",
          systemPrompt:
            "Use the search tool to research the question and summarize key points.",
          tools: [search],
          model: "openai:gpt-6.1-sol",
          middleware: [],
        },
      ],
    }),
  ],
});
```

</details>

<details>
<summary>Anthropic</summary>

```ts
import { createAgent, todoListMiddleware, tool } from "langchain";
import {
  createFilesystemMiddleware,
  createSubAgentMiddleware,
  StateBackend,
} from "deepagents";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var backend = new StateBackend();

var agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  tools: [search],
  middleware: [
    createFilesystemMiddleware({ backend }),
    todoListMiddleware(),
    createSubAgentMiddleware({
      defaultModel: "anthropic:claude-sonnet-4-6",
      defaultTools: [],
      subagents: [
        {
          name: "researcher",
          description: "Searches and returns a structured summary.",
          systemPrompt:
            "Use the search tool to research the question and summarize key points.",
          tools: [search],
          model: "anthropic:claude-sonnet-5",
          middleware: [],
        },
      ],
    }),
  ],
});
```

</details>

<details>
<summary>OpenRouter</summary>

```ts
import { createAgent, todoListMiddleware, tool } from "langchain";
import {
  createFilesystemMiddleware,
  createSubAgentMiddleware,
  StateBackend,
} from "deepagents";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var backend = new StateBackend();

var agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  tools: [search],
  middleware: [
    createFilesystemMiddleware({ backend }),
    todoListMiddleware(),
    createSubAgentMiddleware({
      defaultModel: "anthropic:claude-sonnet-4-6",
      defaultTools: [],
      subagents: [
        {
          name: "researcher",
          description: "Searches and returns a structured summary.",
          systemPrompt:
            "Use the search tool to research the question and summarize key points.",
          tools: [search],
          model: "openrouter:z-ai/glm-5.2",
          middleware: [],
        },
      ],
    }),
  ],
});
```

</details>

<details>
<summary>Fireworks</summary>

```ts
import { createAgent, todoListMiddleware, tool } from "langchain";
import {
  createFilesystemMiddleware,
  createSubAgentMiddleware,
  StateBackend,
} from "deepagents";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var backend = new StateBackend();

var agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  tools: [search],
  middleware: [
    createFilesystemMiddleware({ backend }),
    todoListMiddleware(),
    createSubAgentMiddleware({
      defaultModel: "anthropic:claude-sonnet-4-6",
      defaultTools: [],
      subagents: [
        {
          name: "researcher",
          description: "Searches and returns a structured summary.",
          systemPrompt:
            "Use the search tool to research the question and summarize key points.",
          tools: [search],
          model: "fireworks:accounts/fireworks/models/glm-5p2",
          middleware: [],
        },
      ],
    }),
  ],
});
```

</details>

<details>
<summary>Baseten</summary>

```ts
import { createAgent, todoListMiddleware, tool } from "langchain";
import {
  createFilesystemMiddleware,
  createSubAgentMiddleware,
  StateBackend,
} from "deepagents";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var backend = new StateBackend();

var agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools: [search],
  middleware: [
    createFilesystemMiddleware({ backend }),
    todoListMiddleware(),
    createSubAgentMiddleware({
      defaultModel: "anthropic:claude-sonnet-4-6",
      defaultTools: [],
      subagents: [
        {
          name: "researcher",
          description: "Searches and returns a structured summary.",
          systemPrompt:
            "Use the search tool to research the question and summarize key points.",
          tools: [search],
          model: "baseten:zai-org/GLM-5.2",
          middleware: [],
        },
      ],
    }),
  ],
});
```

</details>

<details>
<summary>Ollama</summary>

```ts
import { createAgent, todoListMiddleware, tool } from "langchain";
import {
  createFilesystemMiddleware,
  createSubAgentMiddleware,
  StateBackend,
} from "deepagents";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var backend = new StateBackend();

var agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  tools: [search],
  middleware: [
    createFilesystemMiddleware({ backend }),
    todoListMiddleware(),
    createSubAgentMiddleware({
      defaultModel: "anthropic:claude-sonnet-4-6",
      defaultTools: [],
      subagents: [
        {
          name: "researcher",
          description: "Searches and returns a structured summary.",
          systemPrompt:
            "Use the search tool to research the question and summarize key points.",
          tools: [search],
          model: "ollama:north-mini-code-1.0",
          middleware: [],
        },
      ],
    }),
  ],
});
```

</details>

详见[子智能体](https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents)。

> [!NOTE]
>
> 此示例从 `deepagents` 软件包导入组件。可以用以下方式安装：
>
> > [tab] npm
> >
> > ```bash
> > npm install deepagents
> > ```
>
> > [tab] yarn
> >
> > ```bash
> > yarn add deepagents
> > ```
>
> > [tab] pnpm
> >
> > ```bash
> > pnpm add deepagents
> > ```

### 为智能体命名 {#name-your-agent}

可以为智能体指定一个标识符。当智能体作为子图嵌入[多智能体系统](https://docs.langchain.com/oss/javascript/langchain/multi-agent)时，标识符尤其有用。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```ts
var agent = createAgent({
  model: "google:gemini-4-hydrogen",
  tools,
  name: "research_assistant",
});
```

</details>

<details>
<summary>OpenAI</summary>

```ts
var agent = createAgent({
  model: "openai:gpt-6.1-sol",
  tools,
  name: "research_assistant",
});
```

</details>

<details>
<summary>Anthropic</summary>

```ts
var agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  tools,
  name: "research_assistant",
});
```

</details>

<details>
<summary>OpenRouter</summary>

```ts
var agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  tools,
  name: "research_assistant",
});
```

</details>

<details>
<summary>Fireworks</summary>

```ts
var agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  tools,
  name: "research_assistant",
});
```

</details>

<details>
<summary>Baseten</summary>

```ts
var agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools,
  name: "research_assistant",
});
```

</details>

<details>
<summary>Ollama</summary>

```ts
var agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  tools,
  name: "research_assistant",
});
```

</details>

### 容错 {#fault-tolerance}

生产环境中的智能体会遇到开发阶段较少出现的故障，例如触发速率限制、模型超时和短暂的 API 错误。容错中间件在基础设施层处理这些故障，无须在每次工具调用或业务逻辑周围编写 `try/catch`。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```ts
import {
  createAgent,
  modelRetryMiddleware,
  tool,
  toolRetryMiddleware,
} from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "google:gemini-4-hydrogen",
  tools: [search],
  middleware: [
    modelRetryMiddleware({ maxRetries: 3 }),
    toolRetryMiddleware({ maxRetries: 2 }),
  ],
});
```

</details>

<details>
<summary>OpenAI</summary>

```ts
import {
  createAgent,
  modelRetryMiddleware,
  tool,
  toolRetryMiddleware,
} from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "openai:gpt-6.1-sol",
  tools: [search],
  middleware: [
    modelRetryMiddleware({ maxRetries: 3 }),
    toolRetryMiddleware({ maxRetries: 2 }),
  ],
});
```

</details>

<details>
<summary>Anthropic</summary>

```ts
import {
  createAgent,
  modelRetryMiddleware,
  tool,
  toolRetryMiddleware,
} from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  tools: [search],
  middleware: [
    modelRetryMiddleware({ maxRetries: 3 }),
    toolRetryMiddleware({ maxRetries: 2 }),
  ],
});
```

</details>

<details>
<summary>OpenRouter</summary>

```ts
import {
  createAgent,
  modelRetryMiddleware,
  tool,
  toolRetryMiddleware,
} from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  tools: [search],
  middleware: [
    modelRetryMiddleware({ maxRetries: 3 }),
    toolRetryMiddleware({ maxRetries: 2 }),
  ],
});
```

</details>

<details>
<summary>Fireworks</summary>

```ts
import {
  createAgent,
  modelRetryMiddleware,
  tool,
  toolRetryMiddleware,
} from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  tools: [search],
  middleware: [
    modelRetryMiddleware({ maxRetries: 3 }),
    toolRetryMiddleware({ maxRetries: 2 }),
  ],
});
```

</details>

<details>
<summary>Baseten</summary>

```ts
import {
  createAgent,
  modelRetryMiddleware,
  tool,
  toolRetryMiddleware,
} from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools: [search],
  middleware: [
    modelRetryMiddleware({ maxRetries: 3 }),
    toolRetryMiddleware({ maxRetries: 2 }),
  ],
});
```

</details>

<details>
<summary>Ollama</summary>

```ts
import {
  createAgent,
  modelRetryMiddleware,
  tool,
  toolRetryMiddleware,
} from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  tools: [search],
  middleware: [
    modelRetryMiddleware({ maxRetries: 3 }),
    toolRetryMiddleware({ maxRetries: 2 }),
  ],
});
```

</details>

另请参阅 [`modelRetryMiddleware`](https://reference.langchain.com/javascript/langchain/index/modelRetryMiddleware)、[`toolRetryMiddleware`](https://reference.langchain.com/javascript/langchain/index/toolRetryMiddleware)和[内置中间件](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in)。

### 防护机制 {#guardrails}

有些规则不能只写在提示词里。不管模型如何响应，这些规则都必须得到一致执行。防护机制会拦截在智能体循环中流动的数据，在工具结果进入模型上下文前应用合规规则或内容策略。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```ts
import { createAgent, piiMiddleware, tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "google:gemini-4-hydrogen",
  tools: [search],
  middleware: [piiMiddleware("email")],
});
```

</details>

<details>
<summary>OpenAI</summary>

```ts
import { createAgent, piiMiddleware, tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "openai:gpt-6.1-sol",
  tools: [search],
  middleware: [piiMiddleware("email")],
});
```

</details>

<details>
<summary>Anthropic</summary>

```ts
import { createAgent, piiMiddleware, tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  tools: [search],
  middleware: [piiMiddleware("email")],
});
```

</details>

<details>
<summary>OpenRouter</summary>

```ts
import { createAgent, piiMiddleware, tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  tools: [search],
  middleware: [piiMiddleware("email")],
});
```

</details>

<details>
<summary>Fireworks</summary>

```ts
import { createAgent, piiMiddleware, tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  tools: [search],
  middleware: [piiMiddleware("email")],
});
```

</details>

<details>
<summary>Baseten</summary>

```ts
import { createAgent, piiMiddleware, tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools: [search],
  middleware: [piiMiddleware("email")],
});
```

</details>

<details>
<summary>Ollama</summary>

```ts
import { createAgent, piiMiddleware, tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  tools: [search],
  middleware: [piiMiddleware("email")],
});
```

</details>

另请参阅 [`piiMiddleware`](https://reference.langchain.com/javascript/langchain/index/piiMiddleware)和[内置中间件](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in)。

### 人工干预 {#steering}

完全自主并非总是合适。无须重新设计智能体，便可在特定决策点加入人工判断，例如执行破坏性写入、发起昂贵的 API 调用，或遇到其他需要判断的操作之前。智能体会暂停等待，人工批准、修改或拒绝操作后，流程再继续执行。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```ts
import { createAgent, humanInTheLoopMiddleware, tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "google:gemini-4-hydrogen",
  tools: [search],
  middleware: [humanInTheLoopMiddleware({ interruptOn: { writeFile: true } })],
});
```

</details>

<details>
<summary>OpenAI</summary>

```ts
import { createAgent, humanInTheLoopMiddleware, tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "openai:gpt-6.1-sol",
  tools: [search],
  middleware: [humanInTheLoopMiddleware({ interruptOn: { writeFile: true } })],
});
```

</details>

<details>
<summary>Anthropic</summary>

```ts
import { createAgent, humanInTheLoopMiddleware, tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  tools: [search],
  middleware: [humanInTheLoopMiddleware({ interruptOn: { writeFile: true } })],
});
```

</details>

<details>
<summary>OpenRouter</summary>

```ts
import { createAgent, humanInTheLoopMiddleware, tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  tools: [search],
  middleware: [humanInTheLoopMiddleware({ interruptOn: { writeFile: true } })],
});
```

</details>

<details>
<summary>Fireworks</summary>

```ts
import { createAgent, humanInTheLoopMiddleware, tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  tools: [search],
  middleware: [humanInTheLoopMiddleware({ interruptOn: { writeFile: true } })],
});
```

</details>

<details>
<summary>Baseten</summary>

```ts
import { createAgent, humanInTheLoopMiddleware, tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools: [search],
  middleware: [humanInTheLoopMiddleware({ interruptOn: { writeFile: true } })],
});
```

</details>

<details>
<summary>Ollama</summary>

```ts
import { createAgent, humanInTheLoopMiddleware, tool } from "langchain";
import * as z from "zod";

var search = tool(({ query }) => `Search results for: ${query}`, {
  name: "search",
  description: "Search for a query and return a short summary.",
  schema: z.object({ query: z.string() }),
});

var agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  tools: [search],
  middleware: [humanInTheLoopMiddleware({ interruptOn: { writeFile: true } })],
});
```

</details>

另请参阅 [`humanInTheLoopMiddleware`](https://reference.langchain.com/javascript/langchain/middleware/humanInTheLoopMiddleware)和[人在回路](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop)。

### 中间件资源 {#middleware-resources}

<CardGroup cols={3}>
  <Card title="中间件概览" icon="route" href="https://docs.langchain.com/oss/javascript/langchain/middleware/overview" arrow>
    了解中间件的整体工作方式以及钩子的触发时机。
  </Card>
  <Card title="内置中间件" icon="package" href="https://docs.langchain.com/oss/javascript/langchain/middleware/built-in" arrow>
    查看完整参考和配置示例。
  </Card>
  <Card title="自定义中间件" icon="code" href="https://docs.langchain.com/oss/javascript/langchain/middleware/custom" arrow>
    编写自己的钩子，以处理业务逻辑、清除个人身份信息等。
  </Card>
</CardGroup>

***

通过 MCP 将[这些文档](https://docs.langchain.com/use-these-docs)接入所用的智能体，即可查询并获取实时答案。

可以[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/agents.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
