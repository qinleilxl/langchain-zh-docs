---
title: Tools
titleZh: 工具
descriptionZh: 定义工具，让 LangChain 智能体能够获取实时数据、执行代码、查询外部数据库并采取行动。
source: https://docs.langchain.com/oss/javascript/langchain/tools
status: translated
---

> **文档索引**
> 在 [LangChain 文档索引](https://docs.langchain.com/llms.txt) 中查看完整的上游文档目录。
> 可以先从索引中查找相关页面。

# 工具

> 定义工具，让 LangChain 智能体能够获取实时数据、执行代码、查询外部数据库并采取行动。

工具扩展了[智能体](https://docs.langchain.com/oss/javascript/langchain/agents)的能力，使它能获取实时数据、执行代码、查询外部数据库，并对外部环境采取行动。

工具本质上是输入输出明确定义的可调用函数。你把工具提供给[聊天模型](https://docs.langchain.com/oss/javascript/langchain/models)，模型会根据对话上下文决定何时调用工具以及传入哪些参数。

> [!TIP]
>
> 有关模型如何处理工具调用，请参阅[工具调用](https://docs.langchain.com/oss/javascript/langchain/models#tool-calling)。可以使用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-tools) 追踪工具调用、调试错误。请按[追踪快速入门](https://docs.langchain.com/langsmith/trace-with-langchain)配置。
>
> 也建议启用 [LangSmith Engine](https://docs.langchain.com/langsmith/engine)，它会监控追踪记录、发现问题并建议修复方案。

## 创建工具 {#create-tools}

### 基本工具定义 {#basic-tool-definition}

创建工具最简单的方法是从 `langchain` 包中导入 `tool` 函数。可以使用 [Zod](https://zod.dev/) 定义工具的输入模式：

```ts
import * as z from "zod"
import { tool } from "langchain"

const searchDatabase = tool(
  ({ query, limit }) => `Found ${limit} results for '${query}'`,
  {
    name: "search_database",
    description: "Search the customer database for records matching the query.",
    schema: z.object({
      query: z.string().describe("Search terms to look for"),
      limit: z.number().describe("Maximum number of results to return"),
    }),
  }
);
```

> [!NOTE]
>
> **服务端工具：**有些聊天模型内置网页搜索、代码解释器等工具，由服务端执行。详见[服务端工具](#server-side-tool-use)。

> [!WARNING]
>
> 工具名称优先使用 `snake_case`，例如 `web_search`，而非 `Web Search`。部分模型提供商无法正确处理带空格或特殊字符的名称，甚至会直接报错。仅使用字母、数字、下划线和连字符，有助于提高跨提供商兼容性。

## 访问上下文 {#access-context}

当工具能够访问对话历史、用户数据和持久记忆等运行时信息时，它能做的事情更多。本节介绍如何在工具内访问和更新这些信息。

### 上下文 {#context}

上下文是调用时传入的不可变配置。可以用它传递用户 ID、会话详情，或对话期间不应改变的应用设置。

> [!NOTE]
>
> `thread_id` 通过 `config.configurable.thread_id` 传入，用来界定*对话*的范围，包括消息历史和检查点；`context` 则携带工具和中间件在调用时读取的*单次运行*数据。持久化需要[检查点保存器](https://docs.langchain.com/oss/javascript/langchain/short-term-memory)。在生产环境中，通常为同一场对话始终使用同一个 `thread_id`，并在每次调用时传入一个 `context` 对象。

工具可以通过 `config` 参数访问智能体的运行时上下文。配置[检查点保存器](https://docs.langchain.com/oss/javascript/langchain/short-term-memory)，传入 `context`，并在各次调用中复用同一个 `thread_id`，即可保留对话历史：

```ts
import * as z from "zod";
import { uuid7 } from "langsmith";
import { ChatOpenAI } from "@langchain/openai";
import { MemorySaver } from "@langchain/langgraph";
import { createAgent, tool } from "langchain";

const getUserName = tool(
  (_, config) => {
    return config.context.user_name;
  },
  {
    name: "get_user_name",
    description: "Get the user's name.",
    schema: z.object({}),
  },
);

const contextSchema = z.object({
  user_name: z.string(),
});

const agent = createAgent({
  // GPT-6 models need the Responses API for tool calling in @langchain/openai.
  model: new ChatOpenAI({ model: "gpt-6.1-sol", useResponsesApi: true }),
  tools: [getUserName],
  checkpointer: new MemorySaver(),
  contextSchema,
});

const threadId = uuid7();
const threadConfig = {
  configurable: { thread_id: threadId },
  context: { user_name: "John Smith" },
};

let result = await agent.invoke(
  {
    messages: [{ role: "user", content: "What is my name?" }],
  },
  threadConfig,
);
console.log(result.messages.at(-1)?.content);

result = await agent.invoke(
  {
    messages: [{ role: "user", content: "What was my name again?" }],
  },
  threadConfig,
);
console.log(result.messages.at(-1)?.content);
```

> [查看示例追踪](https://smith.langchain.com/public/86bb0a4b-1a8b-4f43-8fc9-002b4e1c9b00/r)
>
> 打开此示例的一次公开 LangSmith 运行记录。

### 长期记忆（Store） {#long-term-memory-store}

[`BaseStore`](https://reference.langchain.com/javascript/langchain-core/stores/BaseStore) 提供跨对话的持久存储。状态属于短期记忆；写入存储的数据则在以后的会话中仍然可用。

通过 `config.store` 访问存储。它使用命名空间和键来组织数据：

> [!TIP]
>
> 在生产环境中，请使用持久存储实现，例如 [`PostgresStore`](https://reference.langchain.com/javascript/langchain-langgraph-checkpoint-postgres/store/PostgresStore)、`MongoDBStore` 或 `RedisStore`，而非 `InMemoryStore`。设置方法见[记忆文档](https://docs.langchain.com/oss/javascript/langgraph/add-memory)。

```ts expandable
import * as z from "zod";
import { createAgent, tool } from "langchain";
import { InMemoryStore } from "@langchain/langgraph";
import { ChatOpenAI } from "@langchain/openai";

const store = new InMemoryStore();

// Access memory
const getUserInfo = tool(
  async ({ user_id }) => {
    const value = await store.get(["users"], user_id);
    console.log("get_user_info", user_id, value);
    return value;
  },
  {
    name: "get_user_info",
    description: "Look up user info.",
    schema: z.object({
      user_id: z.string(),
    }),
  }
);

// Update memory
const saveUserInfo = tool(
  async ({ user_id, name, age, email }) => {
    console.log("save_user_info", user_id, name, age, email);
    await store.put(["users"], user_id, { name, age, email });
    return "Successfully saved user info.";
  },
  {
    name: "save_user_info",
    description: "Save user info.",
    schema: z.object({
      user_id: z.string(),
      name: z.string(),
      age: z.number(),
      email: z.string(),
    }),
  }
);

const agent = createAgent({
  model: new ChatOpenAI({ model: "gpt-6.1-sol" }),
  tools: [getUserInfo, saveUserInfo],
  store,
});

// First session: save user info
await agent.invoke({
  messages: [
    {
      role: "user",
      content: "Save the following user: userid: abc123, name: Foo, age: 25, email: foo@langchain.dev",
    },
  ],
});

// Second session: get user info
const result = await agent.invoke({
  messages: [
    { role: "user", content: "Get user info for user with id 'abc123'" },
  ],
});

console.log(result);
// Here is the user info for user with ID "abc123":
// - Name: Foo
// - Age: 25
// - Email: foo@langchain.dev
```

### 流式写入器 {#stream-writer}

工具可以在执行过程中实时发送更新，适用于需要向用户反馈长时间操作进度的场景。

使用 `config.writer` 发送自定义更新：

```ts
import * as z from "zod";
import { tool, ToolRuntime } from "langchain";

const getWeather = tool(
  ({ city }, config: ToolRuntime) => {
    const writer = config.writer;

    // Stream custom updates as the tool executes
    if (writer) {
      writer(`Looking up data for city: ${city}`);
      writer(`Acquired data for city: ${city}`);
    }

    return `It's always sunny in ${city}!`;
  },
  {
    name: "get_weather",
    description: "Get weather for a given city.",
    schema: z.object({
      city: z.string(),
    }),
  }
);
```

### 执行信息 {#execution-info}

在工具内，通过 `runtime.executionInfo` 访问线程 ID、运行 ID 和重试状态：

```ts
import { tool } from "langchain";
import * as z from "zod";

const logExecutionContext = tool(
  async (_input, runtime) => {
    const info = runtime.executionInfo;
    console.log(`Thread: ${info.threadId}, Run: ${info.runId}`);  // [!code highlight]
    console.log(`Attempt: ${info.nodeAttempt}`);
    return "done";
  },
  {
    name: "log_execution_context",
    description: "Log execution identity information.",
    schema: z.object({}),
  }
);
```

> [!NOTE]
>
> 需要 `deepagents>=1.9.0` 或 `@langchain/langgraph>=1.2.8`。

### 服务器信息 {#server-info}

当工具在 Agent Server 上执行时，可以通过 `runtime.serverInfo` 访问助手 ID、图 ID 和通过身份验证的用户：

```ts
import { tool } from "langchain";
import * as z from "zod";

const getAssistantScopedData = tool(
  async (_input, runtime) => {
    const server = runtime.serverInfo;
    if (server != null) {
      console.log(`Assistant: ${server.assistantId}, Graph: ${server.graphId}`);  // [!code highlight]
      if (server.user != null) {
        console.log(`User: ${server.user.identity}`);  // [!code highlight]
      }
    }
    return "done";
  },
  {
    name: "get_assistant_scoped_data",
    description: "Fetch data scoped to the current assistant.",
    schema: z.object({}),
  }
);
```

当工具未在 Agent Server 上运行时，`serverInfo` 为 `null`。

> [!NOTE]
>
> 需要 `deepagents>=1.9.0` 或 `@langchain/langgraph>=1.2.8`。

## 工具执行 {#tool-execution}

在 LangChain 中，工具由智能体使用，例如通过 [`createAgent`](https://reference.langchain.com/javascript/langchain/index/createAgent) 创建的智能体。通过[中间件](https://docs.langchain.com/oss/javascript/langchain/middleware)配置工具的错误处理。

在 LangGraph 工作流中，[`ToolNode`](https://reference.langchain.com/javascript/langchain-langgraph/prebuilt/ToolNode) 负责执行工具。有关 Graph API 的用法，包括工具如何访问当前图状态及单次运行的上下文，请参阅 [ToolNode](https://docs.langchain.com/oss/javascript/langgraph/workflows-agents#toolnode)。

### 工具返回值 {#tool-return-values}

可以根据用途选择工具的返回值：

* 返回 `string`：提供人类可读的结果。
* 返回 `object`：提供供模型解析的结构化结果。
* 返回可附带消息的 `Command`：需要写入状态时使用。

#### 返回字符串 {#return-a-string}

当工具需要提供纯文本供模型读取并用于下一次响应时，返回字符串。

```ts
import { tool } from "langchain";
import * as z from "zod";

const getWeather = tool(({ city }) => `It is currently sunny in ${city}.`, {
  name: "get_weather",
  description: "Get weather for a city.",
  schema: z.object({ city: z.string() }),
});
```

> [查看示例追踪](https://smith.langchain.com/public/780c6bcb-ef85-4e51-adca-ac6ad4f3125c/r)
>
> 打开此示例的一次公开 LangSmith 运行记录。

执行过程：

* 返回值会转换为 `ToolMessage`。
* 模型读取文本，再决定下一步怎么做。
* 除非模型或其他工具之后主动更新，否则智能体的状态字段不会改变。

结果本来就是人类可读的文本时，适合用这种方式。

#### 返回对象 {#return-an-object}

当工具生成供模型查看的结构化数据时，返回对象，例如以键值对组织的数据。

```ts
import { tool } from "langchain";
import * as z from "zod";

const getWeatherData = tool(
  ({ city }) => ({
    city,
    temperature_c: 22,
    conditions: "sunny",
  }),
  {
    name: "get_weather_data",
    description: "Get structured weather data for a city.",
    schema: z.object({ city: z.string() }),
  },
);
```

> [查看示例追踪](https://smith.langchain.com/public/27fa2529-89cd-496c-8618-c8bef92889b0/r)
>
> 打开此示例的一次公开 LangSmith 运行记录。

执行过程：

* 对象会被序列化，作为工具输出返回。
* 模型可以读取特定字段，并据此推理。
* 和字符串一样，此返回值不会直接更新图状态。

如果后续推理更适合使用明确字段，而非自由格式的文本，可以采用这种方式。

#### 返回多模态内容 {#return-multimodal-content}

工具不只可以返回纯文本。如果模型支持多模态工具结果，工具可以返回[标准内容块](https://docs.langchain.com/oss/javascript/langchain/messages#standard-content-blocks)，让模型在一条结果中同时接收文本、图片和其他媒体。

```typescript
import { tool } from "langchain";
import { z } from "zod";

const captureScreenshot = tool(
  async () => [
    { type: "text", text: "Screenshot of the current page:" },
    { type: "image", url: "https://example.com/page.png" },
  ],
  {
    name: "capture_screenshot",
    description: "Capture a screenshot of the current page.",
    schema: z.object({}),
  }
);
```

执行过程：

* 返回值会转换为带有多模态 `content` 的 `ToolMessage`。
* 工具运行后，通过 `message.contentBlocks` 读取标准化的内容块列表。
* 模型必须支持返回的模态。返回图片、音频或视频前，先确认[模型的能力](https://docs.langchain.com/oss/javascript/integrations/chat)。

有关内容块类型和提供商的具体要求，请参阅[多模态消息](https://docs.langchain.com/oss/javascript/langchain/messages#multimodal)。

#### 返回 Command {#return-a-command}

当工具需要更新图状态时，例如设置用户偏好或修改应用状态，请返回 [`Command`](https://reference.langchain.com/javascript/langchain-langgraph/index/Command)。
如果 `Command` 的目标是当前图，请在更新中包含一条 `ToolMessage`，其工具调用 ID 必须与当前调用匹配。
消息历史中的每一次工具调用都必须有对应的 `ToolMessage`。

用 `runtime.toolCallId` 为 `tool_call_id` 参数赋值。

```ts
import { tool, ToolMessage, type ToolRuntime } from "langchain";
import { Command } from "@langchain/langgraph";
import * as z from "zod";

const setLanguage = tool(
  async ({ language }, config: ToolRuntime) => {
    return new Command({
      update: {
        preferredLanguage: language,
        messages: [
          new ToolMessage({
            content: `Language set to ${language}.`,
            tool_call_id: config.toolCallId,
          }),
        ],
      },
    });
  },
  {
    name: "set_language",
    description: "Set the preferred response language.",
    schema: z.object({ language: z.string() }),
  },
);
```

> [查看示例追踪](https://smith.langchain.com/public/f0b7f86f-cad9-4e53-b067-3b00e4fb2631/r)
>
> 打开此示例的一次公开 LangSmith 运行记录。

执行过程：

* 命令通过 `update` 更新状态。
* 同一次运行中的后续步骤可以使用更新后的状态。
* 如果字段可能被并行的工具调用更新，请使用归约器（reducer）。

当工具除了返回数据还需要修改智能体状态时，适合用这种方式。

#### 直接返回工具结果 {#return-directly-from-a-tool}

将工具的 `returnDirect` 设为 `true`，可以让智能体提前结束循环：它会立即把工具输出返回给调用方，无须再交给模型处理。

```ts
import { ChatOpenAI } from "@langchain/openai";
import { createAgent, tool } from "langchain";
import * as z from "zod";

const fetchOrderStatus = tool(
  ({ order_id }) => {
    return `Order ${order_id} is shipped and will arrive in 2 days.`;
  },
  {
    name: "fetch_order_status",
    description: "Fetch the current status of a customer order.",
    schema: z.object({ order_id: z.string() }),
    returnDirect: true,
  },
);

const agent = createAgent({
  model: new ChatOpenAI({ model: "gpt-5.4-mini" }),
  tools: [fetchOrderStatus],
});

const result = await agent.invoke({
  messages: [
    { role: "user", content: "What is the status of order #12345?" },
  ],
});
// The agent returns the tool output directly without another LLM call:
// "Order 12345 is shipped and will arrive in 2 days."
```

> [查看示例追踪](https://smith.langchain.com/public/af9aebfd-5866-47e4-8527-c3d6ba009b5c/r)
>
> 打开此示例的一次公开 LangSmith 运行记录。

执行过程：

* 工具正常执行，其输出封装在 `ToolMessage` 中。
* 智能体停止循环，将工具输出作为最终响应，无须再次调用模型。
* **多个并行工具调用：**如果模型在同一步骤中调用多个工具，所有工具都会先执行完。只有当该批次的**每个**工具都设置了 `returnDirect: true`，智能体才会转到 `END`。最终响应包含该步骤中所有工具的 `ToolMessage` 输出。

适用场景：

* 工具输出已经是可以直接显示给用户的完整答案，例如查询结果。
* 无须进一步推理，想省去一次模型调用。
* 需要保证输出不经改动：模型不能改写、总结工具结果，也不能据此采取其他行动。

> [!WARNING]
>
> 由于模型不会处理工具输出，当结果还需要进一步推理、总结或串联其他工具时，不适合设置 `returnDirect: true`。

> [!WARNING]
>
> **混合并行调用：**如果模型同时调用设置与未设置 `returnDirect: true` 的工具，智能体不会在该步骤退出。该批次的所有 `ToolMessage` 都会交回模型继续推理。只有同一步骤的每次工具调用都设置了 `returnDirect: true`，才会提前结束循环。

### 错误处理 {#error-handling}

通过 LangChain 智能体[中间件](https://docs.langchain.com/oss/javascript/langchain/middleware)处理工具异常，例如重试失败的调用或返回自定义错误消息：

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```ts
import { createAgent, createMiddleware, ToolMessage } from "langchain";

const handleToolErrors = createMiddleware({
  name: "HandleToolErrors",
  wrapToolCall: async (request, handler) => {
    try {
      return await handler(request);
    } catch (error) {
      return new ToolMessage({
        content: `Tool error: Please check your input and try again. (${error})`,
        tool_call_id: request.toolCall.id!,
      });
    }
  },
});

const agent = createAgent({
  model: "google:gemini-4-hydrogen",
  tools: [],
  middleware: [handleToolErrors],
});
```

</details>

<details>
<summary>OpenAI</summary>

```ts
import { createAgent, createMiddleware, ToolMessage } from "langchain";

const handleToolErrors = createMiddleware({
  name: "HandleToolErrors",
  wrapToolCall: async (request, handler) => {
    try {
      return await handler(request);
    } catch (error) {
      return new ToolMessage({
        content: `Tool error: Please check your input and try again. (${error})`,
        tool_call_id: request.toolCall.id!,
      });
    }
  },
});

const agent = createAgent({
  model: "openai:gpt-6.1-sol",
  tools: [],
  middleware: [handleToolErrors],
});
```

</details>

<details>
<summary>Anthropic</summary>

```ts
import { createAgent, createMiddleware, ToolMessage } from "langchain";

const handleToolErrors = createMiddleware({
  name: "HandleToolErrors",
  wrapToolCall: async (request, handler) => {
    try {
      return await handler(request);
    } catch (error) {
      return new ToolMessage({
        content: `Tool error: Please check your input and try again. (${error})`,
        tool_call_id: request.toolCall.id!,
      });
    }
  },
});

const agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  tools: [],
  middleware: [handleToolErrors],
});
```

</details>

<details>
<summary>OpenRouter</summary>

```ts
import { createAgent, createMiddleware, ToolMessage } from "langchain";

const handleToolErrors = createMiddleware({
  name: "HandleToolErrors",
  wrapToolCall: async (request, handler) => {
    try {
      return await handler(request);
    } catch (error) {
      return new ToolMessage({
        content: `Tool error: Please check your input and try again. (${error})`,
        tool_call_id: request.toolCall.id!,
      });
    }
  },
});

const agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  tools: [],
  middleware: [handleToolErrors],
});
```

</details>

<details>
<summary>Fireworks</summary>

```ts
import { createAgent, createMiddleware, ToolMessage } from "langchain";

const handleToolErrors = createMiddleware({
  name: "HandleToolErrors",
  wrapToolCall: async (request, handler) => {
    try {
      return await handler(request);
    } catch (error) {
      return new ToolMessage({
        content: `Tool error: Please check your input and try again. (${error})`,
        tool_call_id: request.toolCall.id!,
      });
    }
  },
});

const agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  tools: [],
  middleware: [handleToolErrors],
});
```

</details>

<details>
<summary>Baseten</summary>

```ts
import { createAgent, createMiddleware, ToolMessage } from "langchain";

const handleToolErrors = createMiddleware({
  name: "HandleToolErrors",
  wrapToolCall: async (request, handler) => {
    try {
      return await handler(request);
    } catch (error) {
      return new ToolMessage({
        content: `Tool error: Please check your input and try again. (${error})`,
        tool_call_id: request.toolCall.id!,
      });
    }
  },
});

const agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools: [],
  middleware: [handleToolErrors],
});
```

</details>

<details>
<summary>Ollama</summary>

```ts
import { createAgent, createMiddleware, ToolMessage } from "langchain";

const handleToolErrors = createMiddleware({
  name: "HandleToolErrors",
  wrapToolCall: async (request, handler) => {
    try {
      return await handler(request);
    } catch (error) {
      return new ToolMessage({
        content: `Tool error: Please check your input and try again. (${error})`,
        tool_call_id: request.toolCall.id!,
      });
    }
  },
});

const agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  tools: [],
  middleware: [handleToolErrors],
});
```

</details>

### 注入状态 {#state-injection}

工具通过 [`ToolRuntime`](https://reference.langchain.com/javascript/langchain/index/Runtime) 访问图状态。有关状态、上下文、存储和流式传输的 API，请参阅[访问上下文](#access-context)。

有关从工具中访问状态、上下文和长期记忆的详细说明，请参阅[访问上下文](#access-context)。

## 动态选择工具 {#dynamic-tool-selection}

动态工具让智能体的可用工具集合在运行时发生变化，而不用一开始就一次性定义。不是什么工具都适合每种情形：工具太多会占用上下文，增加模型出错的概率；工具太少又会限制能力。动态选择工具可以根据身份验证状态、用户权限、功能开关或对话阶段调整可用工具。

根据能否预先确定所有工具，可以采用两种做法：

> [tab] 筛选预注册的工具
>
> 如果在创建智能体时就知道所有可能用到的工具，可以先将它们注册，再根据状态、权限或上下文筛选真正提供给模型的工具。
>
> > [tab] 状态
> >
> > 只在对话达到一定阶段后启用高级工具：
> >
> > ```typescript
> > import { createMiddleware, tool } from "langchain";
> > import { createDeepAgent } from "deepagents";
> >
> > const stateBasedTools = createMiddleware({
> >     name: "StateBasedTools",
> >     wrapModelCall: (request, handler) => {
> >         // Read from State: check authentication and conversation length
> >         const state = request.state as typeof request.state & {
> >             authenticated?: boolean;
> >         };
> >         const isAuthenticated = state.authenticated ?? false;
> >         const messageCount = state.messages.length;
> >
> >         let filteredTools = request.tools;
> >
> >         // Only enable sensitive tools after authentication
> >         if (!isAuthenticated) {
> >             filteredTools = request.tools.filter(
> >                 (t: any) => typeof t.name === "string" && t.name.startsWith("public_"),
> >             );
> >         } else if (messageCount < 5) {
> >             filteredTools = request.tools.filter(
> >                 (t: any) => typeof t.name === "string" && t.name !== "advanced_search",
> >             );
> >         }
> >
> >         return handler({ ...request, tools: filteredTools });
> >     },
> > });
> >
> > const agent = await createDeepAgent({
> >     model: "claude-sonnet-4-6",
> >     tools: tools,
> >     middleware: [stateBasedTools] as any,
> > });
> > ```
>
> > [tab] 存储
> >
> > 根据存储中的用户偏好或功能开关筛选工具：
> >
> > ```typescript
> > import { createMiddleware } from "langchain";
> > import { createDeepAgent, StoreBackend } from "deepagents";
> > import * as z from "zod";
> > import { InMemoryStore } from "@langchain/langgraph";
> >
> > const contextSchema = z.object({
> >   userId: z.string(),
> > });
> >
> > const storeBasedTools = createMiddleware({
> >   name: "StoreBasedTools",
> >   contextSchema,
> >   wrapModelCall: async (request, handler) => {
> >     const userId =
> >       (request.runtime?.context as { userId?: string } | undefined)?.userId ??
> >         "user-123";
> >
> >     // Read from Store: get user's enabled features
> >     const runtimeStore = request.runtime?.store as InMemoryStore | undefined;
> >     const rawFlags = (await runtimeStore?.get(
> >       ["features"],
> >       userId as string,
> >     )) as unknown;
> >     const featureFlags = rawFlags as FeatureFlags | undefined;
> >
> >     let filteredTools = request.tools;
> >
> >     if (featureFlags) {
> >       const enabledFeatures = featureFlags.enabledTools || [];
> >       filteredTools = request.tools.filter((t) =>
> >         enabledFeatures.includes(t.name as string)
> >       );
> >     }
> >
> >     return handler({ ...request, tools: filteredTools });
> >   },
> > });
> >
> > const agent = await createDeepAgent({
> >   model: "claude-sonnet-4-6",
> >   backend: new StoreBackend(),
> >   store,
> >   checkpointer,
> >   tools,
> >   middleware: [storeBasedTools] as any,
> > });
> > ```
>
> > [tab] 运行时上下文
> >
> > 根据运行时上下文中的用户权限筛选工具：
> >
> > ```typescript
> > import * as z from "zod";
> > import { createMiddleware } from "langchain";
> > import { createDeepAgent } from "deepagents";
> >
> > const contextSchema = z.object({
> >   userRole: z.string(),
> > });
> >
> > const contextBasedTools = createMiddleware({
> >   name: "ContextBasedTools",
> >   contextSchema,
> >   wrapModelCall: (request, handler) => {
> >     // Read from Runtime Context: get user role
> >     const userRole = request.runtime.context.userRole;
> >
> >     let filteredTools = request.tools;
> >
> >     if (userRole === "admin") {
> >       // Admins get all tools
> >     } else if (userRole === "editor") {
> >       filteredTools = request.tools.filter((t) => t.name !== "delete_data");
> >     } else {
> >       filteredTools = request.tools.filter(
> >         (t) => (t.name as string).startsWith("read_"),
> >       );
> >     }
> >
> >     return handler({ ...request, tools: filteredTools });
> >   },
> > });
> >
> > const agent = await createDeepAgent({
> >   model: "claude-sonnet-4-6",
> >   store,
> >   checkpointer,
> >   tools,
> >   middleware: [contextBasedTools] as any,
> > });
> > ```
>
> 这种做法适用于以下情况：
>
> * 在编译时或启动时就能确定所有可能用到的工具。
> * 希望根据权限、功能开关或对话状态筛选工具。
> * 工具本身固定，但可用性会变化。
>
> 更多示例请参阅[动态选择工具](https://docs.langchain.com/oss/javascript/langchain/middleware/custom#dynamically-selecting-tools)。

> [tab] 在运行时注册工具
>
> 如果工具是在运行时发现或创建的，例如从 MCP 服务器加载、根据用户数据生成，或从远程注册表获取，就需要动态注册这些工具，并处理它们的执行。
>
> 这需要两个中间件钩子：
>
> 1. `wrapModelCall`：把动态工具加入请求。
> 2. `wrapToolCall`：负责执行动态添加的工具。
>
> ```typescript
> import { createAgent, createMiddleware, tool } from "langchain";
> import * as z from "zod";
>
> // A tool that will be added dynamically at runtime
> const calculateTip = tool(
>   ({ billAmount, tipPercentage = 20 }) => {
>     const tip = billAmount * (tipPercentage / 100);
>     return `Tip: $${tip.toFixed(2)}, Total: $${(billAmount + tip).toFixed(2)}`;
>   },
>   {
>     name: "calculate_tip",
>     description: "Calculate the tip amount for a bill",
>     schema: z.object({
>       billAmount: z.number().describe("The bill amount"),
>       tipPercentage: z.number().default(20).describe("Tip percentage"),
>     }),
>   }
> );
>
> const dynamicToolMiddleware = createMiddleware({
>   name: "DynamicToolMiddleware",
>   wrapModelCall: (request, handler) => {
>     // Add dynamic tool to the request
>     // This could be loaded from an MCP server, database, etc.
>     return handler({
>       ...request,
>       tools: [...request.tools, calculateTip],
>     });
>   },
>   wrapToolCall: (request, handler) => {
>     // Handle execution of the dynamic tool
>     if (request.toolCall.name === "calculate_tip") {
>       return handler({ ...request, tool: calculateTip });
>     }
>     return handler(request);
>   },
> });
>
> const agent = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [getWeather], // Only static tools registered here
>   middleware: [dynamicToolMiddleware],
> });
>
> // The agent can now use both getWeather AND calculateTip
> const result = await agent.invoke({
>   messages: [{ role: "user", content: "Calculate a 20% tip on $85" }],
> });
> ```
>
> 这种做法适用于以下情况：
>
> * 工具在运行时发现，例如从 MCP 服务器获取。
>
> * 工具根据用户数据或配置动态生成。
>
> * 需要接入外部工具注册表。
>
> > [!NOTE]
> >
> > 在运行时注册的工具必须配置 `wrapToolCall` 钩子，因为智能体需要知道如何执行原始工具列表中不存在的工具。没有这个钩子，就无法调用动态添加的工具。

## 无界面工具 {#headless-tools}

有些工具应当在**用户应用所在的环境**执行（通常是浏览器），而不是在智能体进程中执行。使用**无界面工具（headless tools）**时，将工具定义（包括名称、描述和参数模式）随智能体注册在**服务器端**，而**实现**只在**客户端**注册，经过一次简短的中断与恢复流程后执行。

这与函数体在服务器端运行的普通工具不同，也与由模型提供商远程运行内置工具的[服务端工具](#server-side-tool-use)不同。

### 何时使用无界面工具 {#when-to-use-headless-tools}

当操作依赖只有客户端才具备的**环境、设备或界面**时，可以使用无界面工具。例如：

* **浏览器 API：**地理位置、IndexedDB、剪贴板、Canvas 2D、文件选择器、Battery API 等。
* **隐私与本地存储：**让数据保留在设备上，例如用 IndexedDB 保存本地「记忆」。
* **延迟：**纯本地操作不必额外往返服务器。
* **结构化、安全的操作：**优先使用多个小型、带类型的工具（例如为每种 Canvas 基本操作定义一个工具），而不要向 `eval` 发送任意代码。

### 工作原理 {#how-the-pattern-works}

无论在哪个环境中运行，模型看到的都是一个可正常调用的工具，实际执行发生在服务器进程之外。

1. **定义：**用 `langchain` 的 `tool({ name, description, schema })` 定义工具，仅声明元数据和验证规则，不提供服务端执行函数。
2. **实现：**用 `.implement(async (args) => { ... })` 附上实际行为，返回一个**无界面工具实现**（定义加 `execute` 函数）。
3. **注册：**将第 1 步的工具定义注册到 `createAgent` 或图中，模型便可在正常的工具调用循环中看到它。
4. **传入：**通过流式钩子的 `tools` 选项传入第 2 步的实现。

> [!NOTE]
>
> 把**工具定义**（`tool({ name, description, schema })`）和**实现**（`.implement(...)`）放在**不同的模块**里。服务器端智能体和前端都导入同一份定义文件，确保名称和模式一致；客户端执行逻辑留在服务器不会加载的实现模块中。

模型调用这类工具时，运行会**中断**，而不会在服务器上直接执行工具。应用可以检查调用载荷，在合适的环境（例如浏览器、其他服务或人工审核环节）执行操作，再带着工具结果**恢复**图。受支持的 JS SDK 钩子会识别无界面工具产生的中断、运行相应的客户端实现，并提交恢复命令。

可选的 **`onTool`** 回调可以监听生命周期事件（`start`、`success`、`error`），以便在界面中显示加载动画或提示。

<Card title="前端使用无界面工具的模式" href="https://docs.langchain.com/oss/javascript/langchain/frontend/headless-tools" arrow>
  查看完整示例，了解如何用 useStream 在客户端执行只声明了模式的工具。
</Card>

## 预构建工具 {#prebuilt-tools}

LangChain 为网页搜索、代码解释、访问数据库等常见任务提供了许多预构建工具和工具包。这些工具可直接接入智能体，无须编写自定义代码。

有关按类别整理的可用工具完整列表，请参阅[工具与工具包集成](https://docs.langchain.com/oss/javascript/integrations/tools)。

## MCP 服务器提供的工具 {#tools-from-mcp-servers}

[模型上下文协议（MCP）](https://modelcontextprotocol.io)是一项开放协议，用于统一应用向语言模型公开工具的方式。不必自己编写工具，可以连接 MCP 服务器，将其公开的工具适配为 LangChain 工具，再像传入其他工具一样传给智能体。

LangChain 智能体通过 [`@langchain/mcp-adapters`](https://github.com/langchain-ai/langchainjs/tree/main/libs/langchain-mcp-adapters) 调用 MCP 服务器定义的工具。这个库会发现服务器上的工具并将其适配为 LangChain 工具。

有关设置、传输方式和身份验证，请参阅[模型上下文协议（MCP）](https://docs.langchain.com/oss/javascript/langchain/mcp)。

## 服务端工具 {#server-side-tool-use}

部分聊天模型带有由提供商在服务器端执行的内置工具，包括网页搜索、代码解释器等。你无须自行定义或托管工具逻辑。

有关如何启用和使用这些内置工具，请参阅各[聊天模型的集成页面](https://docs.langchain.com/oss/javascript/integrations/providers)和[工具调用文档](https://docs.langchain.com/oss/javascript/langchain/models#server-side-tool-use)。

***

通过 MCP 将[这些文档](https://docs.langchain.com/use-these-docs)接入所用的智能体，即可查询并获取实时答案。

可以[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/tools.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
