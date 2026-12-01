---
title: "Changelog"
titleZh: "更新日志"
descriptionZh: "记录 LangChain JavaScript 和 TypeScript 软件包的更新与改进。"
source: https://docs.langchain.com/oss/javascript/langchain/changelog-js
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可先用索引查找相关页面。

# 更新日志

> 记录 JavaScript 和 TypeScript 软件包的更新与改进

**订阅**：更新日志提供 [RSS 源](https://docs.langchain.com/oss/javascript/releases/changelog/rss.xml)，可接入 [Slack](https://slack.com/help/articles/218688467-Add-RSS-feeds-to-Slack)、[电子邮件](https://zapier.com/apps/email/integrations/rss/1441/send-new-rss-feed-entries-via-email)、[Readybot](https://readybot.io/) 或 [RSS Feeds to Discord Bot](https://rss.app/en/bots/rssfeeds-discord-bot) 等 Discord 机器人，以及其他订阅工具。

**2026 年 11 月 11 日**

## `@langchain/core` v1.4.0 {#@langchain/core-v1-4-0}

`@langchain/core` 1.4 新增决策模型，`langchain` 1.6.5 新增由决策驱动的中间件。

* **Decisions API**：`@langchain/core/decisions` 新增 `BaseDecisionModel`，可对文本、消息和结构化状态给出有类型的概率性回答。问题支持二元判断（`noul`）、类别选择（`choice`）、有序评分（`score`）和边界框（`box`）。回答类型由提出的问题决定。（[langchainjs#12178](https://github.com/langchain-ai/langchainjs/pull/12178)）
* **决策驱动中间件（Beta）**：`modelRouterMiddleware` 根据你配置的选项和指令为每次运行选择模型。`autoModeMiddleware` 对配置中指定的工具调用进行分类，并拦截它判断为有风险的调用。这些中间件的早期版本曾在 `@langchain/typesafe` 发布，现在必须通过 `classifier` 显式提供决策模型。（[langchainjs#12183](https://github.com/langchain-ai/langchainjs/pull/12183)）
* **TypeSafe 0.1**：`TypeSafeClassifier` 实现 Decisions API，并支持图片输入和 `box` 回答。`@langchain/typesafe/middleware` 中的导出已弃用。请改从 `langchain` 导入中间件，并传入 `classifier: new TypeSafeClassifier()`。用法和迁移说明见 [TypeSafe 集成指南](https://docs.langchain.com/oss/javascript/integrations/providers/typesafe)。

**2026 年 10 月 22 日**

## `@langchain/core` v1.3.0 {#@langchain/core-v1-3-0}

在[事件流](https://docs.langchain.com/oss/javascript/langchain/event-streaming.md)中，工具调用参数现在作为 `tool-call-delta` 事件传输。每条事件只携带新生成的参数片段，就像 `text-delta` 只携带文本增量。旧版本使用 `block-delta`，每条事件都会重复此前累积的全部参数。

### 先升级客户端，再升级服务器 {#upgrade-clients-before-the-server}

低于以下版本的客户端无法处理 `tool-call-delta`。例如，较早版本的 `@langchain/react` 可能导致 `useMessages` 视图停止更新。[Agent Server](https://docs.langchain.com/langsmith/agent-server.md) 会原样传递事件，所以客户端收到哪些事件取决于服务器的软件包版本。

1. 在每个读取流的客户端上，将 `@langchain/react`、`@langchain/vue`、`@langchain/svelte` 或 `@langchain/angular` 升级到 1.2.6 或更高版本。
2. 将服务器上的 `@langchain/core` 升级到 1.3.0 或更高版本。还需升级服务器使用的以下提供商包，因为旧版本仍会发送 `block-delta`：
   * `@langchain/openai` 升级至 1.7.0 或更高。
   * `@langchain/anthropic` 升级至 1.6.0 或更高。
   * `@langchain/aws` 升级至 1.5.0 或更高。
   * `@langchain/xai` 升级至 1.5.0 或更高。

升级 `langchain`、`deepagents` 或提供商包可能会引入 `@langchain/core` 1.3.0。若要等所有客户端升级后再升级服务器，请先在 `package.json` 中把 `@langchain/core` 固定为 `<1.3.0`。第 2 步列出的提供商版本都要求 `@langchain/core` 1.3.0，因此在取消固定之前无法安装它们。

**2026 年 10 月 15 日**

## `langchain` v1.5.18 {#langchain-v1-5-18}

`humanInTheLoopMiddleware` 现在可以在每次工具调用时单独暂停。设置 `interruptMode: "per_call"` 后，每个需要审批的调用都会引发自己的中断，你可以凭对应的中断 ID 回答。批量模式仍是默认值。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
humanInTheLoopMiddleware({ interruptOn: {...}, interruptMode: "per_call" });
```

### 新功能 {#features}

* **有类型的回答**：每个中断都附带 `response_schema`，列出该调用允许的决定，客户端可以据此生成表单。详见[读取响应模式](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md#read-the-response-schema)。
* **保存前检查**：LangGraph 在保存之前拒绝无效的回答，让你修正后可以再次回答同一个中断。详见[修正无效的回答](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md#correct-an-invalid-answer)。
* **编辑不会更换被调用的工具**：`edit` 不能改用其他工具，修改后的参数仍按原工具的模式验证。
* **两种模式均支持 `respond`**：与 Python 一样，`interruptOn: { tool: true }` 在两种模式中均允许所有决定，包括 `respond`。

建议新智能体采用按调用模式。LangChain 计划在下一个主要版本将其设为默认。请参阅[为每次工具调用单独暂停](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md#pause-once-per-tool-call)和[人工介入概览](https://docs.langchain.com/oss/javascript/concepts/human-in-the-loop.md)。

**2026 年 3 月 24 日**

## `deepagents` v1.9.0-alpha.0 {#deepagents-v1-9-0-alpha-0}

这是 `deepagents` v1.9.0 的 Alpha 版。

* **[异步子智能体](https://docs.langchain.com/oss/javascript/deepagents/async-subagents.md)**：Deep Agents 可以启动非阻塞的后台任务，用户可在子智能体并行工作时继续与主智能体交互。子智能体需要 [LangSmith Deployment](https://docs.langchain.com/langsmith/deployment.md)。

* **[后端](https://docs.langchain.com/oss/javascript/deepagents/backends.md)协议 v2**：新增后端协议 v2（`BackendProtocolV2`），以向后兼容的方式更新 Deep Agents 后端接口。主要改动：
  * **结构化结果类型**：所有方法现在返回结构化的 `Result` 对象（如 `ReadResult`、`LsResult`、`GrepResult`、`GlobResult`），并通过统一的 `error` 字段处理错误，不再返回裸值或抛出异常。
  * **多模态文件支持**：`read()` 返回一个包含 `.content` 字段的 `ReadResult`，不再直接返回字符串。对于图片、PDF、音频、视频等二进制文件，`readRaw()` 返回完整的原始 `Uint8Array`，让智能体能原生处理多模态文件。
  * **精简方法名称**：`lsInfo` → `ls`，`grepRaw` → `grep`，`globInfo` → `glob`。
  * **向后兼容**：可用 `adaptBackendProtocol` 将现有 v1 后端适配到 v2 接口。v1 接口（`BackendProtocolV1`、`SandboxBackendProtocolV1`）已弃用，但仍为兼容而保留。

**2026 年 1 月 14 日**

## v1.1.0 {#v1-1-0}

### `@langchain/langgraph` {#@langchain/langgraph}

新增 **StateSchema**，以更简洁且不绑定库的方式定义图状态，兼容任何符合 [Standard Schema](https://github.com/standard-schema/standard-schema) 的验证库。

### 支持 Standard JSON Schema {#standard-json-schema-support}

LangGraph 现在支持 [Standard JSON Schema](https://standardschema.dev/json-schema)，这是 Zod 4、Valibot、ArkType 等模式库实现的开放规范。因此可以使用偏好的验证库，而不会被特定库绑定：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { z } from "zod"; // or valibot, arktype, etc.
import { StateSchema, ReducedValue, MessagesValue } from "@langchain/langgraph";

const AgentState = new StateSchema({
  messages: MessagesValue,
  currentStep: z.string(),
  count: z.number().default(0),
  history: new ReducedValue(
    z.array(z.string()).default(() => []),
    {
      inputSchema: z.string(),
      reducer: (current, next) => [...current, next],
    }
  ),
});

// Type-safe state and update types
type State = typeof AgentState.State;
type Update = typeof AgentState.Update;

const graph = new StateGraph(AgentState)
  .addNode("agent", (state) => ({ count: state.count + 1 }))
  .addEdge(START, "agent")
  .addEdge("agent", END)
  .compile();
```

### 新增状态值原语 {#new-state-value-primitives}

* **ReducedValue**：定义带自定义归约器的字段，以累积值。支持独立的输入和输出模式，保证归约器输入的类型安全。
* **UntrackedValue**：定义仅在执行时存在、绝不写入检查点的临时状态，适合数据库连接、缓存或仅在运行时使用的配置。
* **MessagesValue**：用于聊天消息的预构建 `ReducedValue`，使用标准消息归约器。

### 导出的类型辅助工具 {#type-helper-exports}

新导出的类型工具可用于为图构建器之外的函数标注类型：

* `GraphNode<Schema, Nodes?, Config?>`：为节点函数标注类型，提供完整的类型推断。
* `ConditionalEdgeRouter<Schema, Nodes?>`：为条件边路由器标注类型。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
// Type standalone node functions
const myNode: GraphNode<typeof AgentState> = (state, config) => {
  return { count: state.count + 1 };
};

// Use schema type helpers directly
const processState = (state: typeof AgentState.State) => {
  console.log(state.count);
};
```

现有的 `Annotation` 和基于 Zod 的 API 可照常使用。`StateSchema` 是为偏好从模式入手的用户提供的另一项选择。

<Card title="进一步了解 StateSchema" href="https://docs.langchain.com/oss/javascript/langgraph/graph-api.md#schema" rich>
查看如何用 StateSchema、ReducedValue 和 UntrackedValue 定义图状态的完整文档。
</Card>

<Card title="了解类型工具" href="https://docs.langchain.com/oss/javascript/langgraph/graph-api.md#type-utilities" rich>
使用 GraphNode 和 ConditionalEdgeRouter 为图构建器之外的函数标注类型。
</Card>

**2025 年 12 月 12 日**

## v1.2.0 {#v1-2-0}

### `langchain` {#langchain}

* [结构化输出](https://docs.langchain.com/oss/javascript/langchain/structured-output.md)：使用 `providerStrategy` 获取结构化输出时，可手动设置 `strict` 模式。

### `@langchain/openai` {#@langchain/openai}

* **提供商新增内置工具**：支持由提供商在服务端执行的文件搜索、网页搜索、代码解释器、图像生成、计算机操作、Shell 和 MCP 连接器工具。详见[服务端工具的使用](https://docs.langchain.com/oss/javascript/langchain/tools.md#server-side-tool-use)和 [OpenAI](https://docs.langchain.com/oss/javascript/integrations/chat/openai.md) 聊天集成。
* **内容审核**：`ChatOpenAI` 新增 `moderateContent` 选项，用于检测并处理不安全的内容。
* GPT-5.2 Pro 模型优先使用 Responses API。

## v1.3.0 {#v1-3-0}

### `@langchain/anthropic` {#@langchain/anthropic}

* **提供商新增内置工具**：支持由提供商在服务端执行的文本编辑器、网页获取、计算机操作、工具搜索和 MCP 工具集。详见[服务端工具的使用](https://docs.langchain.com/oss/javascript/langchain/tools.md#server-side-tool-use)和 [Anthropic](https://docs.langchain.com/oss/javascript/integrations/chat/anthropic.md) 聊天集成。
* 导出 `ChatAnthropicInput` 类型，提高类型安全性。

## v1.1.0 {#v1-1-0-2}

### `@langchain/ollama` {#@langchain/ollama}

* **原生结构化输出**：通过 `withStructuredOutput` 启用原生结构化输出。
* 支持自定义 `baseUrl`。

## v1.0.0 {#v1-0-0}

### `@langchain/community` {#@langchain/community}

* Jira 文档加载器改用 v3 API。
* LanceDB 新增 `similaritySearch()` 和 `similaritySearchWithScore()` 支持。
* 支持 Elasticsearch 混合搜索。
* 新增 `GoogleCalendarDeleteTool`。
* 修复 LlamaCppEmbeddings、PrismaVectorStore 和 IBM WatsonX 等多个问题，并改进安全性。

### 其他软件包 {#other-packages}

* **@langchain/xai**：原生支持 Live Search。
* **@langchain/tavily**：新增 Tavily 的研究端点。
* **@langchain/mongodb**：新增 MongoDB LLM 缓存。
* **@langchain/mcp-adapters**：新增 `onConnectionError` 选项。
* **@langchain/google-common**：`withStructuredOutput` 支持 `jsonSchema` 方法。
* **@langchain/core**：修复安全问题，改善 Mermaid 图中的子图嵌套，并使用 UUID7 作为运行 ID。

**2025 年 11 月 25 日**

## v1.1.0 {#v1-1-0-3}

* [模型能力配置](https://docs.langchain.com/oss/javascript/langchain/models.md#model-profiles)：聊天模型通过 `.profile` getter 提供支持的功能和能力。数据来自提供模型能力信息的开源项目 [models.dev](https://models.dev)。
* [模型重试中间件](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md#model-retry)：新增中间件，通过可配置的指数退避自动重试失败的模型调用，提高智能体可靠性。
* [内容审核中间件](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md#provider-specific-middleware)：OpenAI 内容审核中间件可以检测并处理智能体交互中的不安全内容，支持检查用户输入、模型输出和工具结果。
* [摘要中间件](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md#summarization)：可根据模型能力配置灵活设置触发点，结合上下文生成摘要。
* [结构化输出](https://docs.langchain.com/oss/javascript/langchain/structured-output.md)：现在可根据模型能力配置推断模型是否支持 `ProviderStrategy`（原生结构化输出）。
* [在 `createAgent` 中使用 `SystemMessage`](https://docs.langchain.com/oss/javascript/langchain/middleware/custom#dynamic-prompt)：现在可把 `SystemMessage` 实例直接传给 `createAgent` 的 `systemPrompt` 参数，也可使用新的 `concat` 方法扩展系统消息。这有助于使用缓存控制和结构化内容块等高级功能。
* [动态系统提示词中间件](https://docs.langchain.com/oss/javascript/langchain/short-term-memory.md)：`dynamicSystemPromptMiddleware` 的返回值现在只会追加内容。返回的 [`SystemMessage`](https://reference.langchain.com/javascript/langchain-core/messages/SystemMessage) 或 `string` 会与已有系统消息合并，使多个修改提示词的中间件更容易组合。
* **改进兼容性**：修复了处理结构化输出和工具模式中的 Zod v4 验证错误时的问题，确保正确显示详细报错。

**2025 年 10 月 20 日**

## v1.0.0 {#v1-0-0-2}

### `langchain` {#langchain-2}

* [发布说明](https://docs.langchain.com/oss/javascript/releases/langchain-v1.md)
* [迁移指南](https://docs.langchain.com/oss/javascript/migrate/langchain-v1.md)

### `langgraph` {#langgraph}

* [发布说明](https://docs.langchain.com/oss/javascript/releases/langgraph-v1.md)
* [迁移指南](https://docs.langchain.com/oss/javascript/migrate/langgraph-v1.md)

如果遇到问题或有反馈，请[提交问题](https://github.com/langchain-ai/docs/issues/new?template=01-langchain.yml)。要查看 v0.x 文档，请前往[归档文档](https://github.com/langchain-ai/langchainjs/tree/v0.3/docs/core_docs/docs)。

***

通过 MCP 将[这套文档](https://docs.langchain.com/use-these-docs.md)连接到你选用的智能体，即可实时查询。

在 [GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/javascript/releases/changelog.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
