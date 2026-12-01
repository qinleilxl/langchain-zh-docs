---
title: "Context engineering in agents"
titleZh: "智能体的上下文工程"
source: "https://docs.langchain.com/oss/javascript/langchain/context-engineering"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 智能体的上下文工程

## 概览 {#overview}

构建智能体或其他 LLM 应用的难点，是让它足够可靠。原型可能运行正常，到了实际环境却常常出问题。

### 为什么智能体会失败？ {#why-do-agents-fail}

智能体失败时，通常是内部的 LLM 调用采取了错误行动，或没有按预期执行。LLM 失败通常有两个原因：

1. 底层 LLM 的能力不足。
2. 没有将合适的上下文传给 LLM。

智能体不够可靠，更多时候是第二个原因造成的。

**上下文工程**就是以合适的格式为 LLM 提供完成任务所需的信息和工具。这是 AI 工程师的首要工作。缺少合适的上下文是提高智能体可靠性的主要障碍，而 LangChain 的智能体抽象就是为方便进行上下文工程而设计的。

> [!TIP]
>
> 初次接触上下文工程？从[概念概览](https://docs.langchain.com/oss/javascript/concepts/context.md)开始，了解上下文有哪些类型，以及何时使用它们。

### 智能体循环 {#the-agent-loop}

典型的智能体循环有两个主要步骤：

1. **调用模型**：将提示词和可用工具传给 LLM，得到一条回复或执行工具的请求。
2. **执行工具**：执行 LLM 请求调用的工具，并返回结果。

![智能体核心循环](/assets/diagrams/core_agent_loop.zh.svg)

这一循环持续运行，直到 LLM 决定结束。

### 可控制的环节 {#what-you-can-control}

要构建可靠的智能体，既要控制循环中每一步的行为，也要控制各步骤之间发生的事。

| 上下文类型 | 控制范围 | 临时还是持久 |
| - | - | - |
| **[模型上下文](#model-context)** | 模型调用的输入，例如指令、消息历史、工具、响应格式 | 临时 |
| **[工具上下文](#tool-context)** | 工具可访问的数据与生成的结果，例如读取或写入状态、存储和运行时上下文 | 持久 |
| **[生命周期上下文](#life-cycle-context)** | 模型与工具调用之间的处理，例如总结、护栏和日志 | 持久 |

<CardGroup cols={2}>
<Card title="临时上下文" icon="bolt" rich>
LLM 在单次调用中可见的信息。可以修改消息、工具或提示词，不必更改已保存的状态。
</Card>
<Card title="持久上下文" icon="database" rich>
保存在状态中、可跨轮次使用的信息。生命周期钩子和工具的写入会持久修改这些信息。
</Card>
</CardGroup>

### 数据来源 {#data-sources}

在这个过程中，智能体会读取或写入多种数据：

| 数据来源 | 别称 | 作用范围 | 示例 |
| - | - | - | - |
| **运行时上下文** | 静态配置 | 当前对话 | 用户 ID、API 密钥、数据库连接、权限、环境设置 |
| **状态** | 短期记忆 | 当前对话 | 当前消息、上传的文件、认证状态、工具结果 |
| **存储** | 长期记忆 | 跨对话 | 用户偏好、提取出的要点、记忆和历史数据 |

### 工作原理 {#how-it-works}

LangChain 的[中间件](https://docs.langchain.com/oss/javascript/langchain/middleware.md)是开发者实现上下文工程的基础机制。

可以用中间件挂接到智能体生命周期的任一步骤，从而：

- 更新上下文。
- 跳转到生命周期中的其他步骤。

本指南会多次用中间件 API 演示如何进行上下文工程。

## 模型上下文 {#model-context}

控制每次模型调用用到的指令、可用工具、模型和输出格式。这些决定直接影响可靠性和成本。

<CardGroup cols={2}>
<Card title="系统提示词" icon="message-2" href="#system-prompt" arrow rich>
开发者提供给 LLM 的基础指令。
</Card>
<Card title="消息" icon="messages" href="#messages" arrow rich>
发送给 LLM 的完整消息列表，也就是对话历史。
</Card>
<Card title="工具" icon="tool" href="#tools" arrow rich>
智能体可调用以执行操作的工具。
</Card>
<Card title="模型" icon="cpu" href="#model" arrow rich>
实际调用的模型及其配置。
</Card>
<Card title="响应格式" icon="braces" href="#response-format" arrow rich>
规定模型最终响应的模式。
</Card>
</CardGroup>

这些模型上下文都可以从**状态**（短期记忆）、**存储**（长期记忆）或**运行时上下文**（静态配置）中获取。

### 系统提示词 {#system-prompt}

系统提示词设定 LLM 的行为和能力。不同用户、上下文及对话阶段可能需要不同指令。可靠的智能体会结合记忆、偏好和配置，向模型提供符合当前对话状态的指令。

> [tab] 状态
>
> 从状态读取消息数量或对话上下文：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
>
> const agent = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [...],
>   middleware: [
>     dynamicSystemPromptMiddleware((state) => {
>       // Read from State: check conversation length
>       const messageCount = state.messages.length;
>
>       let base = "You are a helpful assistant.";
>
>       if (messageCount > 10) {
>         base += "\nThis is a long conversation - be extra concise.";
>       }
>
>       return base;
>     }),
>   ],
> });
> ```

> [tab] 存储
>
> 从长期记忆读取用户偏好：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, dynamicSystemPromptMiddleware } from "langchain";
>
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> type Context = z.infer<typeof contextSchema>;
>
> const agent = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [...],
>   contextSchema,
>   middleware: [
>     dynamicSystemPromptMiddleware<Context>(async (state, runtime) => {
>       const userId = runtime.context.userId;
>
>       // Read from Store: get user preferences
>       const store = runtime.store;
>       const userPrefs = await store.get(["preferences"], userId);
>
>       let base = "You are a helpful assistant.";
>
>       if (userPrefs) {
>         const style = userPrefs.value?.communicationStyle || "balanced";
>         base += `\nUser prefers ${style} responses.`;
>       }
>
>       return base;
>     }),
>   ],
> });
> ```

> [tab] 运行时上下文
>
> 从运行时上下文读取用户 ID 或配置：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, dynamicSystemPromptMiddleware } from "langchain";
>
> const contextSchema = z.object({
>   userRole: z.string(),
>   deploymentEnv: z.string(),
> });
>
> type Context = z.infer<typeof contextSchema>;
>
> const agent = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [...],
>   contextSchema,
>   middleware: [
>     dynamicSystemPromptMiddleware<Context>((state, runtime) => {
>       // Read from Runtime Context: user role and environment
>       const userRole = runtime.context.userRole;
>       const env = runtime.context.deploymentEnv;
>
>       let base = "You are a helpful assistant.";
>
>       if (userRole === "admin") {
>         base += "\nYou have admin access. You can perform all operations.";
>       } else if (userRole === "viewer") {
>         base += "\nYou have read-only access. Guide users to read operations only.";
>       }
>
>       if (env === "production") {
>         base += "\nBe extra careful with any data modifications.";
>       }
>
>       return base;
>     }),
>   ],
> });
> ```

### 消息 {#messages}

消息构成发送给 LLM 的提示词。妥善管理消息内容，才能让模型拿到生成合适回应所需的信息。

> [tab] 状态
>
> 如果上传的文件和当前查询有关，从状态中取出文件上下文并注入消息：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createMiddleware, HumanMessage } from "langchain";
>
> const injectFileContext = createMiddleware({
>   name: "InjectFileContext",
>   wrapModelCall: (request, handler) => {
>     // request.state is a shortcut for request.state.messages
>     const uploadedFiles = request.state.uploadedFiles || [];  // [!code highlight]
>
>     if (uploadedFiles.length > 0) {
>       // Build context about available files
>       const fileDescriptions = uploadedFiles.map(file =>
>         `- ${file.name} (${file.type}): ${file.summary}`
>       );
>
>       const fileContext = `Files you have access to in this conversation:
> ${fileDescriptions.join("\n")}
>
> Reference these files when answering questions.`;
>
>       // Inject file context before recent messages
>       const messages = [  // [!code highlight]
>         ...request.messages,  // Rest of conversation
>         new HumanMessage(fileContext)
>       ];
>       request = { ...request, messages };  // [!code highlight]
>     }
>
>     return handler(request);
>   },
> });
>
> const agent = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [...],
>   middleware: [injectFileContext],
> });
> ```

> [tab] 存储
>
> 注入存储中的用户邮件写作风格，指导模型草拟邮件：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createMiddleware, HumanMessage } from "langchain";
>
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> const injectWritingStyle = createMiddleware({
>   name: "InjectWritingStyle",
>   contextSchema,
>   wrapModelCall: async (request, handler) => {
>     const userId = request.runtime.context.userId;  // [!code highlight]
>
>     // Read from Store: get user's writing style examples
>     const store = request.runtime.store;  // [!code highlight]
>     const writingStyle = await store.get(["writing_style"], userId);  // [!code highlight]
>
>     if (writingStyle) {
>       const style = writingStyle.value;
>       // Build style guide from stored examples
>       const styleContext = `Your writing style:
> - Tone: ${style.tone || 'professional'}
> - Typical greeting: "${style.greeting || 'Hi'}"
> - Typical sign-off: "${style.signOff || 'Best'}"
> - Example email you've written:
> ${style.exampleEmail || ''}`;
>
>       // Append at end - models pay more attention to final messages
>       const messages = [
>         ...request.messages,
>         new HumanMessage(styleContext)
>       ];
>       request = { ...request, messages };  // [!code highlight]
>     }
>
>     return handler(request);
>   },
> });
> ```

> [tab] 运行时上下文
>
> 按用户所在的司法辖区，注入运行时上下文中的合规规则：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createMiddleware, HumanMessage } from "langchain";
>
> const contextSchema = z.object({
>   userJurisdiction: z.string(),
>   industry: z.string(),
>   complianceFrameworks: z.array(z.string()),
> });
>
> type Context = z.infer<typeof contextSchema>;
>
> const injectComplianceRules = createMiddleware<Context>({
>   name: "InjectComplianceRules",
>   contextSchema,
>   wrapModelCall: (request, handler) => {
>     // Read from Runtime Context: get compliance requirements
>     const { userJurisdiction, industry, complianceFrameworks } = request.runtime.context;  // [!code highlight]
>
>     // Build compliance constraints
>     const rules = [];
>     if (complianceFrameworks.includes("GDPR")) {
>       rules.push("- Must obtain explicit consent before processing personal data");
>       rules.push("- Users have right to data deletion");
>     }
>     if (complianceFrameworks.includes("HIPAA")) {
>       rules.push("- Cannot share patient health information without authorization");
>       rules.push("- Must use secure, encrypted communication");
>     }
>     if (industry === "finance") {
>       rules.push("- Cannot provide financial advice without proper disclaimers");
>     }
>
>     if (rules.length > 0) {
>       const complianceContext = `Compliance requirements for ${userJurisdiction}:
> ${rules.join("\n")}`;
>
>       // Append at end - models pay more attention to final messages
>       const messages = [
>         ...request.messages,
>         new HumanMessage(complianceContext)
>       ];
>       request = { ...request, messages };  // [!code highlight]
>     }
>
>     return handler(request);
>   },
> });
> ```

> [!NOTE]
>
> **临时与持久消息更新**
>
> 上述示例用 `wrapModelCall` 做**临时**更新，只更改单次调用发给模型的消息，不修改已保存的状态。
>
> 若要**持久**更新状态，可以采用以下方式：
>
> - 直接从 `wrapModelCall` 返回 [`Command`](https://reference.langchain.com/javascript/langchain-langgraph/index/Command)，从模型调用层写入状态更新。
> - 使用 `beforeModel`、`afterModel` 或 `wrapToolCall`（用于工具返回结果）等生命周期钩子更新对话历史。详细说明见[中间件文档](https://docs.langchain.com/oss/javascript/langchain/middleware.md)。
>
> 更多信息见[更新状态](https://docs.langchain.com/oss/javascript/langchain/middleware/custom.md#state-updates)。

### 工具 {#tools}

工具让模型与数据库、API 和外部系统交互。工具的定义与选择直接影响模型能否有效地完成任务。

#### 定义工具 {#defining-tools}

每个工具都需要明确的名称、描述、参数名和参数说明。这些信息会指导模型判断何时以及如何调用工具。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool } from "@langchain/core/tools";
import { z } from "zod";

const searchOrders = tool(
  async ({ userId, status, limit }) => {
    // Implementation here
  },
  {
    name: "search_orders",
    description: `Search for user orders by status.

    Use this when the user asks about order history or wants to check
    order status. Always filter by the provided status.`,
    schema: z.object({
      userId: z.string().describe("Unique identifier for the user"),
      status: z.enum(["pending", "shipped", "delivered"]).describe("Order status to filter by"),
      limit: z.number().default(10).describe("Maximum number of results to return"),
    }),
  }
);
```

#### 选择工具 {#selecting-tools}

并非每个工具都适用于所有场景。工具过多会使上下文超载，增加模型出错的概率；工具太少又限制了模型的能力。动态选择可依据认证状态、用户权限、功能开关或对话阶段，调整可用的工具集。

> [tab] 状态
>
> 只有当对话进展到特定阶段时，才启用高级工具：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createMiddleware } from "langchain";
>
> const stateBasedTools = createMiddleware({
>   name: "StateBasedTools",
>   wrapModelCall: (request, handler) => {
>     // Read from State: check authentication and conversation length
>     const state = request.state;  // [!code highlight]
>     const isAuthenticated = state.authenticated || false;  // [!code highlight]
>     const messageCount = state.messages.length;
>
>     let filteredTools = request.tools;
>
>     // Only enable sensitive tools after authentication
>     if (!isAuthenticated) {
>       filteredTools = request.tools.filter(t => t.name.startsWith("public_"));  // [!code highlight]
>     } else if (messageCount < 5) {
>       filteredTools = request.tools.filter(t => t.name !== "advanced_search");  // [!code highlight]
>     }
>
>     return handler({ ...request, tools: filteredTools });  // [!code highlight]
>   },
> });
> ```

> [tab] 存储
>
> 按存储中的用户偏好或功能开关筛选工具：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createMiddleware } from "langchain";
>
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> const storeBasedTools = createMiddleware({
>   name: "StoreBasedTools",
>   contextSchema,
>   wrapModelCall: async (request, handler) => {
>     const userId = request.runtime.context.userId;  // [!code highlight]
>
>     // Read from Store: get user's enabled features
>     const store = request.runtime.store;  // [!code highlight]
>     const featureFlags = await store.get(["features"], userId);  // [!code highlight]
>
>     let filteredTools = request.tools;
>
>     if (featureFlags) {
>       const enabledFeatures = featureFlags.value?.enabledTools || [];
>       filteredTools = request.tools.filter(t => enabledFeatures.includes(t.name));  // [!code highlight]
>     }
>
>     return handler({ ...request, tools: filteredTools });  // [!code highlight]
>   },
> });
> ```

> [tab] 运行时上下文
>
> 根据运行时上下文中的用户权限筛选工具：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createMiddleware } from "langchain";
>
> const contextSchema = z.object({
>   userRole: z.string(),
> });
>
> const contextBasedTools = createMiddleware({
>   name: "ContextBasedTools",
>   contextSchema,
>   wrapModelCall: (request, handler) => {
>     // Read from Runtime Context: get user role
>     const userRole = request.runtime.context.userRole;  // [!code highlight]
>
>     let filteredTools = request.tools;
>
>     if (userRole === "admin") {
>       // Admins get all tools
>     } else if (userRole === "editor") {
>       filteredTools = request.tools.filter(t => t.name !== "delete_data");  // [!code highlight]
>     } else {
>       filteredTools = request.tools.filter(t => t.name.startsWith("read_"));  // [!code highlight]
>     }
>
>     return handler({ ...request, tools: filteredTools });  // [!code highlight]
>   },
> });
> ```

参阅[动态工具](https://docs.langchain.com/oss/javascript/langchain/tools.md#dynamic-tool-selection)，了解如何筛选已注册的工具，以及如何在运行时注册工具（例如从 MCP 服务器加载工具）。

### 模型 {#model}

不同模型各有优势，成本和上下文窗口也不同。为当前任务选择合适的模型；在一次智能体运行过程中，任务的需求也可能改变。

> [tab] 状态
>
> 根据状态中的对话长度选择模型：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createMiddleware, initChatModel } from "langchain";
>
> // Initialize models once outside the middleware
> const largeModel = initChatModel("claude-sonnet-4-6");
> const standardModel = initChatModel("gpt-6.1-sol");
> const efficientModel = initChatModel("gpt-5.4-mini");
>
> const stateBasedModel = createMiddleware({
>   name: "StateBasedModel",
>   wrapModelCall: (request, handler) => {
>     // request.messages is a shortcut for request.state.messages
>     const messageCount = request.messages.length;  // [!code highlight]
>     let model;
>
>     if (messageCount > 20) {
>       model = largeModel;
>     } else if (messageCount > 10) {
>       model = standardModel;
>     } else {
>       model = efficientModel;
>     }
>
>     return handler({ ...request, model });  // [!code highlight]
>   },
> });
> ```

> [tab] 存储
>
> 使用存储中用户偏好的模型：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createMiddleware, initChatModel } from "langchain";
>
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> // Initialize available models once
> const MODEL_MAP = {
>   "gpt-6.1-sol": initChatModel("gpt-6.1-sol"),
>   "gpt-5.4-mini": initChatModel("gpt-5.4-mini"),
>   "claude-sonnet": initChatModel("claude-sonnet-4-6"),
> };
>
> const storeBasedModel = createMiddleware({
>   name: "StoreBasedModel",
>   contextSchema,
>   wrapModelCall: async (request, handler) => {
>     const userId = request.runtime.context.userId;  // [!code highlight]
>
>     // Read from Store: get user's preferred model
>     const store = request.runtime.store;  // [!code highlight]
>     const userPrefs = await store.get(["preferences"], userId);  // [!code highlight]
>
>     let model = request.model;
>
>     if (userPrefs) {
>       const preferredModel = userPrefs.value?.preferredModel;
>       if (preferredModel && MODEL_MAP[preferredModel]) {
>         model = MODEL_MAP[preferredModel];  // [!code highlight]
>       }
>     }
>
>     return handler({ ...request, model });  // [!code highlight]
>   },
> });
> ```

> [tab] 运行时上下文
>
> 根据运行时上下文中的成本限制或运行环境选择模型：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createMiddleware, initChatModel } from "langchain";
>
> const contextSchema = z.object({
>   costTier: z.string(),
>   environment: z.string(),
> });
>
> // Initialize models once outside the middleware
> const premiumModel = initChatModel("claude-sonnet-4-6");
> const standardModel = initChatModel("gpt-6.1-sol");
> const budgetModel = initChatModel("gpt-5.4-mini");
>
> const contextBasedModel = createMiddleware({
>   name: "ContextBasedModel",
>   contextSchema,
>   wrapModelCall: (request, handler) => {
>     // Read from Runtime Context: cost tier and environment
>     const costTier = request.runtime.context.costTier;  // [!code highlight]
>     const environment = request.runtime.context.environment;  // [!code highlight]
>
>     let model;
>
>     if (environment === "production" && costTier === "premium") {
>       model = premiumModel;
>     } else if (costTier === "budget") {
>       model = budgetModel;
>     } else {
>       model = standardModel;
>     }
>
>     return handler({ ...request, model });  // [!code highlight]
>   },
> });
> ```

更多示例见[动态选择模型](https://docs.langchain.com/oss/javascript/langchain/models.md#dynamic-model-selection)。

### 响应格式 {#response-format}

结构化输出把非结构化文本转换为通过校验的结构化数据。如果要提取特定字段或把数据交给下游系统，仅返回自由文本是不够的。

**工作原理：** 提供模式作为响应格式后，模型的最终响应会符合该模式。智能体反复调用模型和工具，直到模型不再请求调用工具，然后将最终响应转换为指定格式。

#### 定义格式 {#defining-formats}

模式用于指导模型。字段名、类型和说明明确规定了输出必须遵守的格式。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { z } from "zod";

const customerSupportTicket = z.object({
  category: z.enum(["billing", "technical", "account", "product"]).describe(
    "Issue category"
  ),
  priority: z.enum(["low", "medium", "high", "critical"]).describe(
    "Urgency level"
  ),
  summary: z.string().describe(
    "One-sentence summary of the customer's issue"
  ),
  customerSentiment: z.enum(["frustrated", "neutral", "satisfied"]).describe(
    "Customer's emotional tone"
  ),
}).describe("Structured ticket information extracted from customer message");
```

#### 选择格式 {#selecting-formats}

可以根据用户偏好、对话阶段或角色动态选择响应模式：初期返回简单格式，随着任务变复杂再改用更详细的格式。

> [tab] 状态
>
> 根据对话状态配置结构化输出：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createMiddleware } from "langchain";
> import { z } from "zod";
>
> const simpleResponse = z.object({
>   answer: z.string().describe("A brief answer"),
> });
>
> const detailedResponse = z.object({
>   answer: z.string().describe("A detailed answer"),
>   reasoning: z.string().describe("Explanation of reasoning"),
>   confidence: z.number().describe("Confidence score 0-1"),
> });
>
> const stateBasedOutput = createMiddleware({
>   name: "StateBasedOutput",
>   wrapModelCall: (request, handler) => {
>     // request.state is a shortcut for request.state.messages
>     const messageCount = request.messages.length;  // [!code highlight]
>
>     let responseFormat;
>     if (messageCount < 3) {
>       // Early conversation - use simple format
>       responseFormat = simpleResponse; // [!code highlight]
>     } else {
>       // Established conversation - use detailed format
>       responseFormat = detailedResponse; // [!code highlight]
>     }
>
>     return handler({ ...request, responseFormat });
>   },
> });
> ```

> [tab] 存储
>
> 根据存储中的用户偏好配置输出格式：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createMiddleware } from "langchain";
>
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> const verboseResponse = z.object({
>   answer: z.string().describe("Detailed answer"),
>   sources: z.array(z.string()).describe("Sources used"),
> });
>
> const conciseResponse = z.object({
>   answer: z.string().describe("Brief answer"),
> });
>
> const storeBasedOutput = createMiddleware({
>   name: "StoreBasedOutput",
>   wrapModelCall: async (request, handler) => {
>     const userId = request.runtime.context.userId;  // [!code highlight]
>
>     // Read from Store: get user's preferred response style
>     const store = request.runtime.store;  // [!code highlight]
>     const userPrefs = await store.get(["preferences"], userId);  // [!code highlight]
>
>     const style = userPrefs?.value?.responseStyle || "concise";
>     const responseFormat =
>       style === "verbose" ? verboseResponse : conciseResponse;  // [!code highlight]
>
>     return handler({
>       ...request,
>       responseFormat,
>     });
>   },
> });
> ```

> [tab] 运行时上下文
>
> 根据用户角色、运行环境等运行时上下文配置输出格式：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createMiddleware } from "langchain";
>
> const contextSchema = z.object({
>   userRole: z.string(),
>   environment: z.string(),
> });
>
> const adminResponse = z.object({
>   answer: z.string().describe("Answer"),
>   debugInfo: z.record(z.any()).describe("Debug information"),
>   systemStatus: z.string().describe("System status"),
> });
>
> const userResponse = z.object({
>   answer: z.string().describe("Answer"),
> });
>
> const contextBasedOutput = createMiddleware({
>   name: "ContextBasedOutput",
>   wrapModelCall: (request, handler) => {
>     // Read from Runtime Context: user role and environment
>     const userRole = request.runtime.context.userRole;  // [!code highlight]
>     const environment = request.runtime.context.environment;  // [!code highlight]
>
>     let responseFormat;
>     if (userRole === "admin" && environment === "production") {
>       responseFormat = adminResponse;  // [!code highlight]
>     } else {
>       responseFormat = userResponse;  // [!code highlight]
>     }
>
>     return handler({ ...request, responseFormat });
>   },
> });
> ```

## 工具上下文 {#tool-context}

工具既可以读取上下文，也可以写入上下文。

最基本的情况是：工具接收 LLM 提供的请求参数，执行相应操作，再返回一条携带结果的工具消息。

工具也能为模型获取完成任务所需的重要信息。

### 读取 {#reads}

实际应用中的大多数工具仅靠 LLM 提供的参数还不够。例如，查询数据库需要用户 ID，调用外部服务需要 API 密钥，有些决策则要参考当前会话状态。工具可以读取状态、存储和运行时上下文获取这些信息。

> [tab] 状态
>
> 从状态读取当前会话信息：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, tool, type ToolRuntime } from "langchain";
>
> const checkAuthentication = tool(
>   async (_, runtime: ToolRuntime) => {
>     // Read from State: check current auth status
>     const currentState = runtime.state;
>     const isAuthenticated = currentState.authenticated || false;
>
>     if (isAuthenticated) {
>       return "User is authenticated";
>     } else {
>       return "User is not authenticated";
>     }
>   },
>   {
>     name: "check_authentication",
>     description: "Check if user is authenticated",
>     schema: z.object({}),
>   }
> );
> ```

> [tab] 存储
>
> 从存储读取已持久保存的用户偏好：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, tool, type ToolRuntime } from "langchain";
>
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> const getPreference = tool(
>   async ({ preferenceKey }, runtime: ToolRuntime) => {
>     const userId = runtime.context.userId;
>
>     // Read from Store: get existing preferences
>     const store = runtime.store;
>     const existingPrefs = await store.get(["preferences"], userId);
>
>     if (existingPrefs) {
>       const value = existingPrefs.value?.[preferenceKey];
>       return value ? `${preferenceKey}: ${value}` : `No preference set for ${preferenceKey}`;
>     } else {
>       return "No preferences found";
>     }
>   },
>   {
>     name: "get_preference",
>     description: "Get user preference from Store",
>     schema: z.object({
>       preferenceKey: z.string(),
>     }),
>   }
> );
> ```

> [tab] 运行时上下文
>
> 从运行时上下文读取 API 密钥、用户 ID 等配置：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { tool } from "@langchain/core/tools";
> import { createAgent } from "langchain";
>
> const contextSchema = z.object({
>   userId: z.string(),
>   apiKey: z.string(),
>   dbConnection: z.string(),
> });
>
> const fetchUserData = tool(
>   async ({ query }, runtime: ToolRuntime<any, typeof contextSchema>) => {
>     // Read from Runtime Context: get API key and DB connection
>     const { userId, apiKey, dbConnection } = runtime.context;
>
>     // Use configuration to fetch data
>     const results = await performDatabaseQuery(dbConnection, query, apiKey);
>
>     return `Found ${results.length} results for user ${userId}`;
>   },
>   {
>     name: "fetch_user_data",
>     description: "Fetch data using Runtime Context configuration",
>     schema: z.object({
>       query: z.string(),
>     }),
>   }
> );
>
> const agent = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [fetchUserData],
>   contextSchema,
> });
> ```

### 写入 {#writes}

工具结果可以帮助智能体完成当前任务。工具既能把结果直接返回给模型，也能更新智能体的记忆，让后续步骤取得重要的上下文。

> [tab] 状态
>
> 用 `Command` 把仅适用于本会话的信息写入状态：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { tool } from "@langchain/core/tools";
> import { createAgent } from "langchain";
> import { Command } from "@langchain/langgraph";
>
> const authenticateUser = tool(
>   async ({ password }) => {
>     // Perform authentication
>     if (password === "correct") {
>       // Write to State: mark as authenticated using Command
>       return new Command({
>         update: { authenticated: true },
>       });
>     } else {
>       return new Command({ update: { authenticated: false } });
>     }
>   },
>   {
>     name: "authenticate_user",
>     description: "Authenticate user and update State",
>     schema: z.object({
>       password: z.string(),
>     }),
>   }
> );
> ```

> [tab] 存储
>
> 写入存储，以便在其他会话中复用数据：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, tool, type ToolRuntime } from "langchain";
>
> const savePreference = tool(
>   async ({ preferenceKey, preferenceValue }, runtime: ToolRuntime<any, typeof contextSchema>) => {
>     const userId = runtime.context.userId;
>
>     // Read existing preferences
>     const store = runtime.store;
>     const existingPrefs = await store.get(["preferences"], userId);
>
>     // Merge with new preference
>     const prefs = existingPrefs?.value || {};
>     prefs[preferenceKey] = preferenceValue;
>
>     // Write to Store: save updated preferences
>     await store.put(["preferences"], userId, prefs);
>
>     return `Saved preference: ${preferenceKey} = ${preferenceValue}`;
>   },
>   {
>     name: "save_preference",
>     description: "Save user preference to Store",
>     schema: z.object({
>       preferenceKey: z.string(),
>       preferenceValue: z.string(),
>     }),
>   }
> );
> ```

工具如何访问状态、存储和运行时上下文，参阅[工具](https://docs.langchain.com/oss/javascript/langchain/tools.md)中的完整示例。

## 生命周期上下文 {#life-cycle-context}

控制智能体核心步骤**之间**的行为。可以拦截这些步骤之间的数据流，实现总结、护栏和日志等跨步骤功能。

正如[模型上下文](#model-context)和[工具上下文](#tool-context)所示，[中间件](https://docs.langchain.com/oss/javascript/langchain/middleware.md)是实现上下文工程的机制。中间件能挂接到智能体生命周期的任一步骤，从而：

1. **更新上下文**：修改状态和存储以持久保留变更、更新对话历史或保存提取出的要点。
2. **跳转到其他步骤**：根据上下文改变智能体循环的下一步。例如，满足指定条件时跳过工具执行，或修改上下文后重新调用模型。

![智能体循环中的中间件钩子](/assets/diagrams/middleware-flow.zh.svg)

### 示例：自动总结 {#example-summarization}

自动压缩过长的对话历史是最常见的生命周期模式之一。与[模型上下文](#messages)中的临时消息裁剪不同，总结会**持久更新状态**，用一条保存下来的总结替换旧消息，供后续所有轮次使用。

LangChain 为此提供了内置中间件：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, summarizationMiddleware } from "langchain";

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [...],
  middleware: [
    summarizationMiddleware({
      model: "gpt-5.4-mini",
      trigger: { tokens: 4000 },
      keep: { messages: 20 },
    }),
  ],
});
```

当对话超过 Token 上限时，总结中间件会自动：

1. 单独调用一次 LLM，总结较早的消息。
2. 在状态中用总结消息永久替换这些旧消息。
3. 完整保留最近的消息，供模型参考。

总结后的对话历史会永久更新；后续轮次看到的是总结，而不是其替换的原始消息。

> [!NOTE]
>
> 有关内置中间件与可用钩子的完整列表，以及如何创建自定义中间件，请参阅[中间件文档](https://docs.langchain.com/oss/javascript/langchain/middleware.md)。

## 最佳实践 {#best-practices}

1. **从简单方案开始。** 先使用静态提示词和工具，只在需要时加入动态逻辑。
2. **逐项测试。** 每次只添加一项上下文工程功能。
3. **监测性能。** 跟踪模型调用、Token 用量和延迟。
4. **使用内置中间件。** 例如[总结中间件](https://docs.langchain.com/oss/javascript/langchain/middleware#summarization)和 [LLM 工具选择中间件](https://docs.langchain.com/oss/javascript/langchain/middleware#llm-tool-selector)。
5. **记录上下文策略。** 明确传递了哪些上下文，以及传递的原因。
6. **区分临时与持久变更。** 模型上下文的变更只在单次调用中生效，生命周期上下文的变更则会保存到状态。

## 相关资源 {#related-resources}

- [上下文概念概览](https://docs.langchain.com/oss/javascript/concepts/context.md)：了解上下文类型及其适用场景。
- [中间件](https://docs.langchain.com/oss/javascript/langchain/middleware.md)：完整的中间件指南。
- [工具](https://docs.langchain.com/oss/javascript/langchain/tools.md)：如何创建工具与访问上下文。
- [记忆](https://docs.langchain.com/oss/javascript/concepts/memory.md)：短期记忆与长期记忆的模式。
- [智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md)：智能体的核心概念。

***

[通过 MCP 将这些文档连接到智能体](https://docs.langchain.com/use-these-docs.md)，实时查阅文档。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/context-engineering.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
