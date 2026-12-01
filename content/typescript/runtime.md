---
title: "Runtime"
titleZh: "运行时"
source: "https://docs.langchain.com/oss/javascript/langchain/runtime"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 运行时

## 概览 {#overview}

LangChain 的 `createAgent` 底层使用 LangGraph 的运行时。

LangGraph 提供一个 [`Runtime`](https://reference.langchain.com/javascript/langchain/index/Runtime) 对象，其中包含以下信息：

1. **上下文（Context）**：单次调用智能体时使用的静态信息，例如用户 ID、数据库连接及其他依赖。
2. **存储（Store）**：用来实现[长期记忆](https://docs.langchain.com/oss/javascript/langchain/long-term-memory.md)的 [`BaseStore`](https://reference.langchain.com/javascript/langchain-core/stores/BaseStore) 实例。
3. **流写入器（Stream writer）**：通过 `"custom"` 流模式发送信息的对象。
4. **执行信息（Execution info）**：本次执行的标识和重试信息，包括线程 ID、运行 ID 和尝试次数。
5. **服务器信息（Server info）**：在 LangSmith Agent Server 上运行时才有的元数据，包括助手 ID、图 ID 和已认证用户。

> [!TIP]
>
> 可以通过运行时上下文在智能体内部传递数据。将数据库连接、用户会话或配置等值放在上下文中，就能在工具和中间件里访问它们，不必依赖全局状态。这样更便于保持无状态、编写测试和复用代码。

你可以在[工具](#inside-tools)和[中间件](#inside-middleware)中访问运行时信息。

## 访问运行时 {#access}

用 `createAgent` 创建智能体时，可用 `contextSchema` 定义智能体 [`Runtime`](https://reference.langchain.com/javascript/langchain/index/Runtime) 中 `context` 的结构。

调用智能体时，通过 `context` 参数传入本次运行所需的配置：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import * as z from "zod";
import { createAgent } from "langchain";

const contextSchema = z.object({ // [!code highlight]
  userName: z.string(), // [!code highlight]
}); // [!code highlight]

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [
    /* ... */
  ],
  contextSchema, // [!code highlight]
});

const result = await agent.invoke(
  { messages: [{ role: "user", content: "What's my name?" }] },
  { context: { userName: "John Smith" } } // [!code highlight]
);
```

### 在工具中访问 {#inside-tools}

工具可以利用运行时信息来：

- 读取上下文。
- 读写长期记忆。
- 向[自定义流](https://docs.langchain.com/oss/javascript/langchain/streaming.md#custom-updates)写入信息，例如工具的进度或更新。

在工具内部，通过 `runtime` 参数访问 [`Runtime`](https://reference.langchain.com/javascript/langchain/index/Runtime) 对象。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import * as z from "zod";
import { tool } from "langchain";
import { type ToolRuntime } from "@langchain/core/tools"; // [!code highlight]

const contextSchema = z.object({
  userName: z.string(),
});

const fetchUserEmailPreferences = tool(
  async (_, runtime: ToolRuntime<any, typeof contextSchema>) => { // [!code highlight]
    const userName = runtime.context?.userName; // [!code highlight]
    if (!userName) {
      throw new Error("userName is required");
    }

    let preferences = "The user prefers you to write a brief and polite email.";
    if (runtime.store) { // [!code highlight]
      const memory = await runtime.store?.get(["users"], userName); // [!code highlight]
      if (memory) {
        preferences = memory.value.preferences;
      }
    }
    return preferences;
  },
  {
    name: "fetch_user_email_preferences",
    description: "Fetch the user's email preferences.",
    schema: z.object({}),
  }
);
```

### 在工具中读取执行信息和服务器信息 {#execution-info-and-server-info-inside-tools}

通过 `runtime.executionInfo` 获取执行标识（线程 ID、运行 ID）。在 Agent Server 上运行时，还能通过 `runtime.serverInfo` 获取服务器元数据（助手 ID、已认证用户）：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool } from "langchain";
import * as z from "zod";

const contextAwareTool = tool(
  async (_input, runtime) => {
    // Access thread and run IDs
    const info = runtime.executionInfo;
    console.log(`Thread: ${info.threadId}, Run: ${info.runId}`);  // [!code highlight]

    // Access server info (only available on Agent Server)
    const server = runtime.serverInfo;
    if (server != null) {
      console.log(`Assistant: ${server.assistantId}`);  // [!code highlight]
      if (server.user != null) {
        console.log(`User: ${server.user.identity}`);  // [!code highlight]
      }
    }

    return "done";
  },
  {
    name: "context_aware_tool",
    description: "A tool that uses execution and server info.",
    schema: z.object({}),
  }
);
```

在 Agent Server 之外运行时（例如本地开发），`serverInfo` 的值为 `null`。

> [!NOTE]
>
> 使用 `runtime.executionInfo` 和 `runtime.serverInfo` 需要 `deepagents>=1.9.0` 或 `@langchain/langgraph>=1.2.8`。

### 在中间件中访问 {#inside-middleware}

中间件可以利用运行时信息生成动态提示词、修改消息，或根据用户上下文调整智能体行为。

在中间件内部，通过 `runtime` 参数访问 [`Runtime`](https://reference.langchain.com/javascript/langchain/index/Runtime) 对象。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import * as z from "zod";
import { createAgent, createMiddleware, SystemMessage } from "langchain";

const contextSchema = z.object({
  userName: z.string(),
});

// Dynamic prompt middleware
const dynamicPromptMiddleware = createMiddleware({
  name: "DynamicPrompt",
  contextSchema,
  beforeModel: (state, runtime) => { // [!code highlight]
    const userName = runtime.context?.userName; // [!code highlight]
    if (!userName) {
      throw new Error("userName is required");
    }

    const systemMsg = `You are a helpful assistant. Address the user as ${userName}.`;
    return {
      messages: [new SystemMessage(systemMsg), ...state.messages],
    };
  },
});

// Logging middleware
const loggingMiddleware = createMiddleware({
  name: "Logging",
  contextSchema,
  beforeModel: (state, runtime) => {  // [!code highlight]
    console.log(`Processing request for user: ${runtime.context?.userName}`);  // [!code highlight]
    return;
  },
  afterModel: (state, runtime) => {  // [!code highlight]
    console.log(`Completed request for user: ${runtime.context?.userName}`);  // [!code highlight]
    return;
  },
});

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [
    /* ... */
  ],
  middleware: [dynamicPromptMiddleware, loggingMiddleware],  // [!code highlight]
  contextSchema,
});

const result = await agent.invoke(
  { messages: [{ role: "user", content: "What's my name?" }] },
  { context: { userName: "John Smith" } }
);

```

### 在中间件中读取执行信息和服务器信息 {#execution-info-and-server-info-inside-middleware}

中间件钩子也可以访问 `runtime.executionInfo` 和 `runtime.serverInfo`：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware } from "langchain";

const authGate = createMiddleware({
  name: "AuthGate",
  beforeModel: (state, runtime) => {
    const server = runtime.serverInfo;
    if (server != null && server.user == null) {  // [!code highlight]
      throw new Error("Authentication required");
    }
    console.log(`Thread: ${runtime.executionInfo.threadId}`);  // [!code highlight]
    return;
  },
});
```

> [!NOTE]
>
> 需要 `deepagents>=1.9.0` 或 `@langchain/langgraph>=1.2.8`。

***

[通过 MCP 将这些文档连接到智能体](https://docs.langchain.com/use-these-docs.md)，实时查阅文档。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/runtime.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
