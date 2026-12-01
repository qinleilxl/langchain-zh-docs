---
title: "Models"
titleZh: "模型"
descriptionZh: "初始化和配置 TypeScript 聊天模型，了解模型调用、流式输出、工具调用、结构化输出与多模态能力。"
source: https://docs.langchain.com/oss/javascript/langchain/models
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可通过此索引查找所有文档页面。

# 模型

> 初始化和配置聊天模型。聊天模型是 LangChain 智能体的推理核心，支持工具调用、结构化输出和多模态输入。

[大语言模型（LLM）](https://en.wikipedia.org/wiki/Large_language_model)能够理解和生成人类语言，无需为每项任务单独训练，就能写作、翻译、总结和回答问题。

除了生成文本，许多模型还支持：

* [工具调用](#tool-calling)：调用外部工具，例如查询数据库或请求 API，并在回答中使用结果。
* [结构化输出](#structured-output)：让模型按预先定义的格式返回响应。
* [多模态](#multimodal)：处理和返回图像、音频、视频等非文本数据。
* [推理](#reasoning)：通过多个推理步骤得出结论。

模型是[智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md)的推理核心。它负责决定要调用哪些工具、如何解读结果，以及何时给出最终答案。

所选模型的质量和能力直接影响智能体的基础可靠性和性能。不同模型各有所长：有些更善于遵循复杂指令，有些擅长结构化推理，还有些支持更长的上下文窗口，能处理更多信息。

通过 LangChain 的标准模型接口，你可以使用多家供应商的集成，试用和切换不同的模型，找到最适合当前场景的选择。

各供应商的集成方式和模型能力，请参阅对应的[聊天模型页面](https://docs.langchain.com/oss/javascript/integrations/chat.md)。

> [!TIP]
>
> [LangSmith](https://docs.langchain.com/langsmith/observability.md) 可以追踪每次模型调用，帮助你比较不同供应商、检查工具路由并排查故障。请参阅[追踪快速入门](https://docs.langchain.com/langsmith/trace-with-langchain.md)完成设置。
>
> 也建议配置 [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md)，用它监控追踪记录、发现问题并提出修复建议。

## 基本用法 {#basic-usage}

模型有两种用法：

1. **用于智能体**：创建[智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md#model)时，可以动态指定模型。
2. **独立使用**：无需智能体框架，可直接在智能体循环之外调用模型，完成文本生成、分类或信息提取等任务。

两种用法共用同一个模型接口，因此可以先从简单的用法开始，再按需扩展到更复杂的智能体工作流。

### 初始化模型 {#initialize-a-model}

在 LangChain 中独立使用模型，最简单的方法是用 `initChatModel` 初始化所选[聊天模型供应商](https://docs.langchain.com/oss/javascript/integrations/chat.md)的模型。下面是几种示例：

> [tab] OpenAI
>
> 参阅 [OpenAI 聊天模型集成文档](https://docs.langchain.com/oss/javascript/integrations/chat/openai.md)。
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm install @langchain/openai
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm install @langchain/openai
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/openai
> ```
>
> ```bash bun theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> bun add @langchain/openai
> ```
>
> ```typescript initChatModel theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { initChatModel } from "langchain";
>
> process.env.OPENAI_API_KEY = "your-api-key";
>
> const model = await initChatModel("gpt-6.1-sol");
> ```
>
> ```typescript 模型类 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { ChatOpenAI } from "@langchain/openai";
>
> const model = new ChatOpenAI({
>   model: "gpt-6.1-sol",
>   apiKey: "your-api-key"
> });
> ```

> [tab] Anthropic
>
> 参阅 [Anthropic 聊天模型集成文档](https://docs.langchain.com/oss/javascript/integrations/chat/anthropic.md)。
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm install @langchain/anthropic
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm install @langchain/anthropic
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/anthropic
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm add @langchain/anthropic
> ```
>
> ```typescript initChatModel theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { initChatModel } from "langchain";
>
> process.env.ANTHROPIC_API_KEY = "your-api-key";
>
> const model = await initChatModel("claude-sonnet-4-6");
> ```
>
> ```typescript 模型类 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { ChatAnthropic } from "@langchain/anthropic";
>
> const model = new ChatAnthropic({
>   model: "claude-sonnet-4-6",
>   apiKey: "your-api-key"
> });
> ```

> [tab] Azure
>
> 参阅 [Azure 聊天模型集成文档](https://docs.langchain.com/oss/javascript/integrations/chat/azure.md)。
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm install @langchain/azure
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm install @langchain/azure
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/azure
> ```
>
> ```bash bun theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> bun add @langchain/azure
> ```
>
> ```typescript initChatModel theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { initChatModel } from "langchain";
>
> process.env.AZURE_OPENAI_API_KEY = "your-api-key";
> process.env.AZURE_OPENAI_ENDPOINT = "your-endpoint";
> process.env.OPENAI_API_VERSION = "your-api-version";
>
> const model = await initChatModel("azure_openai:gpt-6.1-sol");
> ```
>
> ```typescript 模型类 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { AzureChatOpenAI } from "@langchain/openai";
>
> const model = new AzureChatOpenAI({
>   model: "gpt-6.1-sol",
>   azureOpenAIApiKey: "your-api-key",
>   azureOpenAIApiEndpoint: "your-endpoint",
>   azureOpenAIApiVersion: "your-api-version"
> });
> ```

> [tab] Google Gemini
>
> 参阅 [ChatGoogle 聊天模型集成文档](https://docs.langchain.com/oss/javascript/integrations/chat/google.md)。
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm install @langchain/google
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm install @langchain/google
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/google
> ```
>
> ```bash bun theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> bun add @langchain/google
> ```
>
> ```typescript initChatModel theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { initChatModel } from "langchain";
>
> process.env.GOOGLE_API_KEY = "your-api-key";
>
> const model = await initChatModel("google:gemini-4-hydrogen");
> ```
>
> ```typescript 模型类 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { ChatGoogle } from "@langchain/google/node";
>
> const model = new ChatGoogle({
>   model: "gemini-4-hydrogen",
>   apiKey: "your-api-key"
> });
> ```

> [tab] Bedrock Converse
>
> 参阅 [AWS Bedrock 聊天模型集成文档](https://docs.langchain.com/oss/javascript/integrations/chat/bedrock_converse.md)。
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm install @langchain/aws
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm install @langchain/aws
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/aws
> ```
>
> ```bash bun theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> bun add @langchain/aws
> ```
>
> ```typescript initChatModel theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { initChatModel } from "langchain";
>
> // Follow the steps here to configure your credentials:
> // https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started.html
>
> const model = await initChatModel("bedrock:gpt-6.1-sol");
> ```
>
> ```typescript 模型类 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { ChatBedrockConverse } from "@langchain/aws";
>
> // Follow the steps here to configure your credentials:
> // https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started.html
>
> const model = new ChatBedrockConverse({
>   model: "gpt-6.1-sol",
>   region: "us-east-2"
> });
> ```

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const response = await model.invoke("Why do parrots talk?");
```

有关如何传入模型[参数](#parameters)等详情，请参阅 [`initChatModel`](https://reference.langchain.com/javascript/langchain/chat_models/universal/initChatModel) API 参考。

### 支持的供应商和模型 {#supported-providers-and-models}

LangChain 通过专门的集成包支持各大模型供应商。每个集成包都实现相同的标准接口，因此切换供应商时无需改写应用逻辑。集成包会将模型名称直接传给供应商 API，所以供应商推出新模型后，无需更新 LangChain 即可使用新名称。

你可以浏览[支持的供应商完整列表](https://docs.langchain.com/oss/javascript/integrations/providers/overview.md)，或阅读[供应商和模型](https://docs.langchain.com/oss/javascript/concepts/providers-and-models.md)，了解供应商、集成包和模型名称如何配合使用。

### 主要方法 {#key-methods}

<Card title="单次调用" href="#invoke" icon="send" arrow horizontal>
模型接收消息作为输入，生成完整响应后返回消息。
</Card>

<Card title="流式输出" href="#stream" icon="broadcast" arrow horizontal>
调用模型，在生成过程中实时接收输出。
</Card>

<Card title="批量调用" href="#batch" icon="grip-vertical" arrow horizontal>
将多个请求批量发送给模型，提高处理效率。
</Card>

> [!NOTE]
>
> 除了聊天模型，LangChain 还支持嵌入模型和向量存储等相关技术。详情请参阅[集成目录](https://docs.langchain.com/oss/javascript/integrations/providers/overview.md)。

## 参数 {#parameters}

可以通过参数配置聊天模型的行为。支持的参数因模型和供应商而异，常见参数包括：

**`model`**：`string`，必填。

要使用的模型名称或标识符。也可以按 `{model_provider}:{model}` 格式在一个参数中同时指定供应商和模型，例如 `openai:o1`。

**`apiKey`**：`string`。

向模型供应商验证身份所需的密钥，通常在申请模型访问权限时获得。应用常通过环境变量读取密钥，也就是由操作系统、微服务等在程序外部设置的变量。

**`temperature`**：`number`。

控制模型输出的随机性。值越高，回答通常越有创意；值越低，回答越趋于确定。

**`maxTokens`**：`number`。

限制响应中的 token 总数，从而控制输出长度。Token 是模型读取和生成内容的基本单位。各供应商的划分方式可能不同，一个 token 通常对应一个完整单词或单词的一部分。

**`timeout`**：`number`。

等待模型响应的最长时间（毫秒）。超过该时间后取消请求。

**`maxRetries`**：`number`，默认值为 `6`。

请求因网络超时或速率限制等原因失败后，系统最多重试的次数。重试采用带随机抖动的指数退避策略。网络错误、速率限制（429）和服务器错误（5xx）会自动重试，401（未授权）或 404 等客户端错误则不会。在网络不稳定的环境中运行耗时较长的[智能体](https://docs.langchain.com/oss/javascript/deepagents/overview.md)任务时，可考虑将此值提高到 10–15。

对于支持[模型重试中间件](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md#model-retry)的供应商，中间件会接管它包裹的调用的重试逻辑，此设置不适用于这些调用。

使用 `initChatModel` 时，可以直接传入这些参数：

```typescript 使用模型参数初始化 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const model = await initChatModel(
    "claude-sonnet-4-6",
    { temperature: 0.7, timeout: 30, maxTokens: 1000, maxRetries: 6 }
)
```

### 连接容错 {#connection-resilience}

大多数 LangChain 聊天模型集成会采用指数退避自动重试失败的 API 请求，包括网络错误、速率限制（429）和服务器错误（5xx）。401（未授权）、404 等客户端错误不会重试。

默认情况下，模型最多重试 **6 次**。

创建模型时可以调整 `maxRetries` 和 `timeout`，然后将模型实例传给 `createAgent` 或 `createDeepAgent`，也可以独立调用它：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { initChatModel } from "langchain";

const model = await initChatModel("google:gemini-4-hydrogen", {
  maxRetries: 10, // Increase for unreliable networks (default: 6)
  timeout: 120_000, // Milliseconds; increase for slow connections
});
```

> [!TIP]
>
> 如果智能体图需要长时间运行，而网络又不稳定，可以提高 `maxRetries`（例如设为 10–15），并配置[检查点保存器](https://docs.langchain.com/oss/javascript/langgraph/persistence.md)，以便在失败后保留进度。

> [!NOTE]
>
> 各聊天模型集成还可能提供额外参数，用于控制供应商特有的功能。
>
> 例如，[`ChatOpenAI`](https://reference.langchain.com/javascript/langchain-openai/ChatOpenAI) 的 `useResponsesApi` 参数用于选择 OpenAI 的 Responses API 或 Completions API。
>
> 如需查看特定聊天模型支持的全部参数，请参阅[聊天模型集成](https://docs.langchain.com/oss/javascript/integrations/chat.md)。

***

## 调用方式 {#invocation}

聊天模型只有在被调用时才会生成输出。主要有三种调用方式，分别适用于不同的场景。

### 单次调用（invoke） {#invoke}

最直接的方式是调用 [`invoke()`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModel/invoke)，传入一条消息或一个消息列表。

```typescript 单条消息 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const response = await model.invoke("Why do parrots have colorful feathers?");
console.log(response);
```

可以向聊天模型传入消息列表来表示对话历史。每条消息都带有一个角色，用来标识这条消息在对话中由谁发送。

有关消息角色、类型和内容的更多信息，请参阅[消息指南](https://docs.langchain.com/oss/javascript/langchain/messages.md)。

```typescript 对象格式 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const conversation = [
  { role: "system", content: "You are a helpful assistant that translates English to French." },
  { role: "user", content: "Translate: I love programming." },
  { role: "assistant", content: "J'adore la programmation." },
  { role: "user", content: "Translate: I love building applications." },
];

const response = await model.invoke(conversation);
console.log(response);  // AIMessage("J'adore créer des applications.")
```

```typescript 消息对象 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { HumanMessage, AIMessage, SystemMessage } from "langchain";

const conversation = [
  new SystemMessage("You are a helpful assistant that translates English to French."),
  new HumanMessage("Translate: I love programming."),
  new AIMessage("J'adore la programmation."),
  new HumanMessage("Translate: I love building applications."),
];

const response = await model.invoke(conversation);
console.log(response);  // AIMessage("J'adore créer des applications.")
```

> [!NOTE]
>
> 如果调用返回的是字符串，请检查所用的是聊天模型还是旧版文本补全 LLM。旧版文本补全 LLM 会直接返回字符串。LangChain 聊天模型的类名以 `Chat` 开头，例如 [`ChatOpenAI`](https://reference.langchain.com/javascript/langchain-openai/ChatOpenAI)。

### 流式输出（stream） {#stream}

大多数模型可以在生成内容的同时流式输出。逐步显示结果能显著改善用户体验，尤其是在响应较长时。

调用 [`stream()`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModel/stream) 会返回一个迭代器。迭代器按照顺序提供集合中的各个元素。随着模型生成内容，迭代器会依次产出输出块，可以通过循环实时处理每一块：

```typescript 基础文本流式输出 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const stream = await model.stream("Why do parrots have colorful feathers?");
for await (const chunk of stream) {
  console.log(chunk.text)
}
```

```typescript 流式输出工具调用、推理和其他内容 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const stream = await model.stream("What color is the sky?");
for await (const chunk of stream) {
  for (const block of chunk.contentBlocks) {
    if (block.type === "reasoning") {
      console.log(`Reasoning: ${block.reasoning}`);
    } else if (block.type === "tool_call_chunk") {
      console.log(`Tool call chunk: ${block}`);
    } else if (block.type === "text") {
      console.log(block.text);
    } else {
      ...
    }
  }
}
```

[`invoke()`](#invoke) 会等模型生成完整响应后返回单个 [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage)。`stream()` 则会返回多个 [`AIMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk) 对象，每个对象包含部分输出文本。这些块可以合并成一条完整消息：

```typescript 合成 AIMessage theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
let full: AIMessageChunk | null = null;
for await (const chunk of stream) {
  full = full ? full.concat(chunk) : chunk;
  console.log(full.text);
}

// The
// The sky
// The sky is
// The sky is typically
// The sky is typically blue
// ...

console.log(full.contentBlocks);
// [{"type": "text", "text": "The sky is typically blue..."}]
```

合并后的消息可像 [`invoke()`](#invoke) 生成的消息一样使用。例如，可以把它加入消息历史，再将历史记录作为对话上下文传回模型。

> [!WARNING]
>
> 只有程序的每一步都能处理流式数据块，才能实现端到端的流式输出。例如，如果应用必须把完整输出读入内存才能处理，它就不支持流式处理。

> [accordion] 流式输出进阶
>
> > [accordion] 流式事件
> >
> > LangChain 聊天模型还可以通过
> > [`streamEvents()`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModel/streamEvents) 以流式方式返回带有语义的事件。
> >
> > 这样可以按事件类型和其他元数据筛选结果，同时在后台将输出合并成完整消息。示例如下：
> >
> > ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > const stream = await model.streamEvents("Hello");
> > for await (const event of stream) {
> >     if (event.event === "on_chat_model_start") {
> >         console.log(`Input: ${event.data.input}`);
> >     }
> >     if (event.event === "on_chat_model_stream") {
> >         console.log(`Token: ${event.data.chunk.text}`);
> >     }
> >     if (event.event === "on_chat_model_end") {
> >         console.log(`Full message: ${event.data.output.text}`);
> >     }
> > }
> > ```
> >
> > ```txt theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > Input: Hello
> > Token: Hi
> > Token:  there
> > Token: !
> > Token:  How
> > Token:  can
> > Token:  I
> > ...
> > Full message: Hi there! How can I help today?
> > ```
> >
> > 事件类型等详情见 [`streamEvents()`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModel/streamEvents) API 参考。
>
> > [accordion] 聊天模型的自动流式模式
> >
> > 在某些情况下，即使未显式调用流式方法，LangChain 也会自动为聊天模型开启流式模式。这在使用非流式 `invoke()` 方法，却仍需要让整个应用流式输出（包括聊天模型的中间结果）时尤其有用。
> >
> > 例如，在 [LangGraph 智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md)中，可以在节点内调用 `model.invoke()`；当应用以流式模式运行时，LangChain 会自动改用流式处理。
> >
> > #### 工作原理 {#how-it-works}
> >
> > 对聊天模型调用 `invoke()` 时，如果 LangChain 检测到整个应用正在进行流式输出，就会自动切换到内部流式模式。对调用 `invoke()` 的代码来说，返回结果不变，但聊天模型流式输出时，LangChain 的回调系统会负责触发 [`on_llm_new_token`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/BaseCallbackHandler/handleLLMNewToken) 事件。
> >
> > 这些回调事件让 LangGraph 的 `stream()` 和 `streamEvents()` 能够实时返回聊天模型的输出。

### 批量调用（batch） {#batch}

将彼此独立的请求批量发送给模型，可以并行处理，从而显著提高性能并降低成本：

```typescript 批量调用 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const responses = await model.batch([
  "Why do parrots have colorful feathers?",
  "How do airplanes fly?",
  "What is quantum computing?",
  "Why do parrots have colorful feathers?",
  "How do airplanes fly?",
  "What is quantum computing?",
]);
for (const response of responses) {
  console.log(response);
}
```

> [!TIP]
>
> 使用 `batch()` 处理大量输入时，可以通过 [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig) 对象的 `maxConcurrency` 属性控制最大并行调用数。
>
> ```typescript 限制并发数的批量调用 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> model.batch(
>   listOfInputs,
>   {
>     maxConcurrency: 5,  // Limit to 5 parallel calls
>   }
> )
> ```
>
> 支持的属性完整列表见 [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig) API 参考。

有关批量调用的更多详情，请参阅 [`batch()` API 参考](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModel/batch)。

***

## 工具调用 {#tool-calling}

模型可以请求调用工具来执行任务，例如从数据库获取数据、搜索网页或运行代码。一个工具由两部分组成：

1. 模式（schema）：包括工具名称、描述和／或参数定义，通常使用 JSON Schema。
2. 要执行的函数或协程（即可以暂停、稍后再恢复执行的方法）。

> [!NOTE]
>
> 「函数调用」和「工具调用」在本文中含义相同。

下面是用户和模型之间工具调用的基本流程：用户询问两个城市的天气，模型判断需要调用哪些工具，并行发起查询，再根据工具返回的结果回答用户。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
sequenceDiagram
    participant U as User
    participant M as Model
    participant T as Tools

    U->>M: "What's the weather in SF and NYC?"
    M->>M: Analyze request & decide tools needed

    par Parallel Tool Calls
        M->>T: getWeather("San Francisco")
        M->>T: getWeather("New York")
    end

    par Tool Execution
        T-->>M: SF weather data
        T-->>M: NYC weather data
    end

    M->>M: Process results & generate response
    M->>U: "SF: 72°F sunny, NYC: 68°F cloudy"
```

使用 [`bindTools`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModel/bindTools) 将自己定义的工具绑定到模型。后续调用中，模型就可以按需选择任一绑定的工具。

部分模型供应商提供在服务端执行的内置工具，例如网页搜索和代码解释器。可以通过模型参数或调用参数启用，例如在 [`ChatOpenAI`](https://docs.langchain.com/oss/javascript/integrations/chat/openai) 和 [`ChatAnthropic`](https://docs.langchain.com/oss/javascript/integrations/chat/anthropic) 中使用这些功能。详情请参阅相应的[供应商文档](https://docs.langchain.com/oss/javascript/integrations/providers/overview.md)。

> [!TIP]
>
> 有关工具的具体创建方法和其他选项，请参阅[工具指南](https://docs.langchain.com/oss/javascript/langchain/tools.md)。

```typescript 绑定自定义工具 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool } from "langchain";
import * as z from "zod";
import { ChatOpenAI } from "@langchain/openai";

const getWeather = tool(
  (input) => `It's sunny in ${input.location}.`,
  {
    name: "get_weather",
    description: "Get the weather at a location.",
    schema: z.object({
      location: z.string().describe("The location to get the weather for"),
    }),
  },
);

const model = new ChatOpenAI({ model: "gpt-6.1-sol" });
const modelWithTools = model.bindTools([getWeather]);  // [!code highlight]

const response = await modelWithTools.invoke("What's the weather like in Boston?");
const toolCalls = response.tool_calls || [];
for (const tool_call of toolCalls) {
  // View tool calls made by the model
  console.log(`Tool: ${tool_call.name}`);
  console.log(`Args: ${tool_call.args}`);
}
```

绑定自定义工具后，模型的响应中会包含执行工具的**请求**。如果在[智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md)外独立使用模型，你需要执行工具并把结果交回模型，供后续推理使用。如果使用[智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md)，智能体循环会自动处理工具的执行过程。

以下是工具调用的几种常见用法。

> [accordion] 工具执行循环
>
> 当模型返回工具调用请求时，需要执行工具并将结果传回模型。这样就形成一个对话循环，模型可以用工具结果生成最终响应。LangChain 的[智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md)可以自动协调这个过程。
>
> 下面是一个简单的示例：
>
> ```typescript 工具执行循环 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> // Bind (potentially multiple) tools to the model
> const tools = [getWeather]
> const toolsByName = Object.fromEntries(tools.map((tool) => [tool.name, tool]))
> const modelWithTools = model.bindTools(tools)
>
> // Step 1: Model generates tool calls
> const messages = [{"role": "user", "content": "What's the weather in Boston?"}]
> const ai_msg = await modelWithTools.invoke(messages)
> messages.push(ai_msg)
>
> // Step 2: Execute tools and collect results
> for (const tool_call of ai_msg.tool_calls) {
>     // Execute the tool with the generated arguments
>     const tool = toolsByName[tool_call.name]
>     const tool_result = await tool.invoke(tool_call)
>     messages.push(tool_result)
> }
>
> // Step 3: Pass results back to model for final response
> const final_response = await modelWithTools.invoke(messages)
> console.log(final_response.text)
> // "The current weather in Boston is 72°F and sunny."
> ```
>
> 每条返回的 [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage) 都包含一个与原调用相符的 `tool_call_id`，便于模型把结果与请求对应起来。

> [accordion] 强制工具调用
>
> 默认情况下，模型会根据用户的输入，自行选择是否调用已绑定的工具。也可以强制模型调用指定工具，或要求模型从列表中**任选一个**工具进行调用：
>
> ```typescript 强制调用任一工具 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> const modelWithTools = model.bindTools([tool_1], { toolChoice: "any" })
> ```
>
> ```typescript 强制调用指定工具 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> const modelWithTools = model.bindTools([tool_1], { toolChoice: "tool_1" })
> ```
>
> **警告：** 强制调用时，即使没有合适的工具，模型也会调用一个已绑定的工具。如果工具过滤器或路由器漏掉了当前请求需要的工具，模型可能会改用会改变状态的工具。例如，用户只是想查询工单状态，模型却调用了关闭工单的工具。只有确认所需工具已绑定时才强制调用，否则让模型自行选择。

> [accordion] 并行工具调用
>
> 许多模型可以在适当时并行调用多个工具，同时从不同来源获取信息。
>
> ```typescript 并行工具调用 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> const tools = [getWeather]
> const toolsByName = Object.fromEntries(tools.map((tool) => [tool.name, tool]))
> const modelWithTools = model.bindTools(tools)
>
> const response = await modelWithTools.invoke(
>     "What's the weather in Boston and Tokyo?"
> )
>
>
> // The model may generate multiple tool calls
> console.log(response.tool_calls)
> // [
> //   { name: 'get_weather', args: { location: 'Boston' }, id: 'call_1' },
> //   { name: 'get_weather', args: { location: 'Tokyo' }, id: 'call_2' }
> // ]
>
>
> // Execute all tools (can be done in parallel with async)
> const results = []
> for (const tool_call of response.tool_calls || []) {
>     const tool = toolsByName[tool_call.name]
>     const result = await tool.invoke(tool_call)
>     results.push(result)
> }
> ```
>
> 模型会根据请求的操作能否独立执行，判断是否适合并行调用。
>
> > [!TIP]
> >
> > 大多数支持工具调用的模型默认启用并行调用。部分供应商（如 [OpenAI](https://docs.langchain.com/oss/javascript/integrations/chat/openai.md) 和 [Anthropic](https://docs.langchain.com/oss/javascript/integrations/chat/anthropic.md)）允许关闭这项功能。下面保留了上游提供的 Python 示例；TypeScript 可用的参数请参阅相应的集成文档。
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > model.bind_tools([get_weather], parallel_tool_calls=False)
> > ```

> [accordion] 流式工具调用
>
> 流式输出时，工具调用会通过 [`ToolCallChunk`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/ToolCallChunk) 逐步构建。这样可以在生成过程中看到工具调用，无需等到整个响应完成。
>
> ```typescript 流式工具调用 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> const stream = await modelWithTools.stream(
>     "What's the weather in Boston and Tokyo?"
> )
> for await (const chunk of stream) {
>     // Tool call chunks arrive progressively
>     if (chunk.tool_call_chunks) {
>         for (const tool_chunk of chunk.tool_call_chunks) {
>         console.log(`Tool: ${tool_chunk.get('name', '')}`)
>         console.log(`Args: ${tool_chunk.get('args', '')}`)
>         }
>     }
> }
>
> // Output:
> // Tool: get_weather
> // Args:
> // Tool:
> // Args: {"loc
> // Tool:
> // Args: ation": "BOS"}
> // Tool: get_time
> // Args:
> // Tool:
> // Args: {"timezone": "Tokyo"}
> ```
>
> 可以累积多个块，将它们合并成完整的工具调用：
>
> ```typescript 累积工具调用块 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> let full: AIMessageChunk | null = null
> const stream = await modelWithTools.stream("What's the weather in Boston?")
> for await (const chunk of stream) {
>     full = full ? full.concat(chunk) : chunk
>     console.log(full.contentBlocks)
> }
> ```

***

## 结构化输出 {#structured-output}

可以要求模型按照指定的模式返回响应，以便解析输出并用于后续处理。LangChain 支持多种模式类型，也提供多种方式确保输出符合模式。

> [!TIP]
>
> 如需进一步了解，请参阅[结构化输出](https://docs.langchain.com/oss/javascript/langchain/structured-output.md)。

> [tab] Zod
>
> 建议使用 [Zod 模式](https://zod.dev/)定义输出结构。提供 Zod 模式后，LangChain 还会用 Zod 的解析方法验证模型输出是否符合该模式。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
>
> const Movie = z.object({
>   title: z.string().describe("The title of the movie"),
>   year: z.number().describe("The year the movie was released"),
>   director: z.string().describe("The director of the movie"),
>   rating: z.number().describe("The movie's rating out of 10"),
> });
>
> const modelWithStructure = model.withStructuredOutput(Movie);
>
> const response = await modelWithStructure.invoke("Provide details about the movie Inception");
> console.log(response);
> // {
> //   title: "Inception",
> //   year: 2010,
> //   director: "Christopher Nolan",
> //   rating: 8.8,
> // }
> ```

> [tab] JSON Schema
>
> 如果需要更细致的控制，或需要和其他系统互操作，可以直接提供原始 JSON Schema。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> const jsonSchema = {
>   "title": "Movie",
>   "description": "A movie with details",
>   "type": "object",
>   "properties": {
>     "title": {
>       "type": "string",
>       "description": "The title of the movie",
>     },
>     "year": {
>       "type": "integer",
>       "description": "The year the movie was released",
>     },
>     "director": {
>       "type": "string",
>       "description": "The director of the movie",
>     },
>     "rating": {
>       "type": "number",
>       "description": "The movie's rating out of 10",
>     },
>   },
>   "required": ["title", "year", "director", "rating"],
> }
>
> const modelWithStructure = model.withStructuredOutput(
>   jsonSchema,
>   { method: "jsonSchema" },
> )
>
> const response = await modelWithStructure.invoke("Provide details about the movie Inception")
> console.log(response)  // {'title': 'Inception', 'year': 2010, ...}
> ```

> [tab] Standard Schema
>
> 也支持实现 [Standard Schema](https://standardschema.dev/) 规范的库所定义的模式。运行时会调用模式对象的 `~standard.validate()` 方法执行验证。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as v from "valibot";
> import { toStandardJsonSchema } from "@valibot/to-json-schema";
>
> const Movie = toStandardJsonSchema(
>   v.object({
>     title: v.pipe(v.string(), v.description("The title of the movie")),
>     year: v.pipe(v.number(), v.description("The year the movie was released")),
>     director: v.pipe(v.string(), v.description("The director of the movie")),
>     rating: v.pipe(v.number(), v.description("The movie's rating out of 10")),
>   })
> );
>
> const modelWithStructure = model.withStructuredOutput(Movie);
>
> const response = await modelWithStructure.invoke("Provide details about the movie Inception");
> console.log(response);
> // {
> //   title: "Inception",
> //   year: 2010,
> //   director: "Christopher Nolan",
> //   rating: 8.8,
> // }
> ```

> [!NOTE]
>
> **使用结构化输出时的注意事项：**
>
> * **输出方式**：某些供应商支持多种 `method` 选项，例如 `'jsonSchema'`、`'functionCalling'` 和 `'jsonMode'`。
> * **保留原始消息**：用 [`includeRaw: true`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModel/withStructuredOutput) 同时获取解析后的输出和原始 [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage)。
> * **验证**：Zod 和 Standard Schema 对象会自动验证输出；JSON Schema 需要手动验证。
> * **Standard Schema**：支持所有实现 [Standard Schema](https://standardschema.dev/) 规范的模式库，并会在运行时执行验证。
> * **模型拒绝**：除非设为 `includeRaw: true`，否则模型拒绝时，结构化输出会抛出 `ModelRefusalError`。参阅[处理模型拒绝](#handle-a-model-refusal)和[结构化输出](https://docs.langchain.com/oss/javascript/langchain/structured-output.md#model-refusal)。
>
> 各供应商支持的方法和配置选项见相应的[集成页面](https://docs.langchain.com/oss/javascript/integrations/providers/overview.md)。

> [accordion] 示例：同时返回原始消息和解析结果
>
> 除了解析结果，还可以返回原始 [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage)，以读取[Token 用量](#token-usage)等响应元数据。为此，在调用 [`withStructuredOutput`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModel/withStructuredOutput) 时设置 [`includeRaw: true`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModel/withStructuredOutput)：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
>
> const Movie = z.object({
>   title: z.string().describe("The title of the movie"),
>   year: z.number().describe("The year the movie was released"),
>   director: z.string().describe("The director of the movie"),
>   rating: z.number().describe("The movie's rating out of 10"),
>   title: z.string().describe("The title of the movie"),
>   year: z.number().describe("The year the movie was released"),
>   director: z.string().describe("The director of the movie"),  // [!code highlight]
>   rating: z.number().describe("The movie's rating out of 10"),
> });
>
> const modelWithStructure = model.withStructuredOutput(Movie, { includeRaw: true });
>
> const response = await modelWithStructure.invoke("Provide details about the movie Inception");
> console.log(response);
> // {
> //   raw: AIMessage { ... },
> //   parsed: { title: "Inception", ... }
> // }
> ```

> [accordion] 示例：嵌套结构
>
> 模式可以嵌套：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
>
> const Actor = z.object({
>   name: z.string(),
>   role: z.string(),
> });
>
> const MovieDetails = z.object({
>   title: z.string(),
>   year: z.number(),
>   cast: z.array(Actor),
>   genres: z.array(z.string()),
>   budget: z.number().nullable().describe("Budget in millions USD"),
> });
>
> const modelWithStructure = model.withStructuredOutput(MovieDetails);
> ```

### 处理模型拒绝 {#handle-a-model-refusal}

模型拒绝回答时（例如出于安全策略），供应商会将其作为成功响应返回，而非报错。直接调用模型时，返回的消息包含一个 [`refusal` 内容块](https://docs.langchain.com/oss/javascript/langchain/messages#content-block-reference)。调用 `withStructuredOutput` 时，则会抛出 `@langchain/core/errors` 中的 [`ModelRefusalError`](https://reference.langchain.com/javascript/langchain-core/errors/ModelRefusalError)，而不是解析错误。错误对象的 `rawMessage` 保留了模型的原始拒绝响应。 在所用集成与版本支持结束原因映射的情况下，消息的 `response_metadata.normalized_finish_reason` 为 `"refusal"`，详见[结束原因](/docs/typescript/messages/#finish-reason)。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { ModelRefusalError } from "@langchain/core/errors";

const modelWithStructure = model.withStructuredOutput(Movie);

try {
  await modelWithStructure.invoke("Provide details about the movie Inception");
} catch (error) {
  if (ModelRefusalError.isInstance(error)) {
    console.log(error.message); // Model refused to produce the requested output (category='cyber'): ...
    const refused = error.rawMessage;
  }
}
```

设置 `includeRaw: true` 时，`withStructuredOutput` 不会抛出此错误。模型拒绝时返回 `parsed: null`，可检查 `raw` 中是否包含拒绝内容块：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const modelWithStructure = model.withStructuredOutput(Movie, { includeRaw: true });
const response = await modelWithStructure.invoke("Provide details about the movie Inception");
const refusal = response.raw.contentBlocks.find((block) => block.type === "refusal");
```

LangChain 可以检测 OpenAI、Anthropic 和 Gemini（`@langchain/google`）模型的拒绝。Gemini 拦截提示词时不会返回消息，不论是否设置 `includeRaw`，`@langchain/google` 都会抛出错误，而不是返回拒绝内容块。对该错误调用 `ModelRefusalError.isInstance` 会得到 `true`。在智能体中，如果添加了 [`modelRefusalMiddleware`](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in#model-refusal)，则 `createAgent` 的 `responseFormat` 对应的调用在模型拒绝时会抛出 `ModelRefusalError`。参阅[结构化输出](https://docs.langchain.com/oss/javascript/langchain/structured-output.md#model-refusal)和[处理拒绝](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md#handle-a-refusal)。

> [!NOTE]
>
> 拒绝处理要求 `@langchain/core>=1.3.7`、`@langchain/openai>=1.8.3`、`@langchain/anthropic>=1.6.3` 和 `@langchain/google>=0.2.14`。

***

## 进阶主题 {#advanced-topics}

### 模型能力描述（model profile） {#model-profiles}

> [!NOTE]
>
> 模型能力描述要求 `langchain>=1.1`。

LangChain 聊天模型可通过 `profile` 属性公开一个对象，列出模型支持的功能和能力：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
model.profile;
// {
//   maxInputTokens: 400000,
//   imageInputs: true,
//   reasoningOutput: true,
//   toolCalling: true,
//   ...
// }
```

完整字段列表见 [API 参考](https://reference.langchain.com/javascript/langchain-core/language_models/profile/ModelProfile)。

大部分模型能力数据来自开源项目 [models.dev](https://github.com/sst/models.dev)。LangChain 在这些数据的基础上补充了一些字段，以满足自身的使用需求，并随上游项目的演进保持同步。

应用可以根据模型能力数据动态调整行为。例如：

1. [摘要中间件](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md#summarization)可以根据模型的上下文窗口大小触发摘要。
2. `createAgent` 可根据模型是否原生支持结构化输出等信息，自动判断采用哪种[结构化输出](https://docs.langchain.com/oss/javascript/langchain/structured-output.md)策略。
3. 可以根据模型支持的[模态](#multimodal)和最大输入 token 数，判断某个输入是否可用。
4. [Deep Agents Code](https://docs.langchain.com/oss/deepagents/code) 的[交互式模型切换器](https://docs.langchain.com/oss/deepagents/code/providers.md#which-models-appear-in-the-switcher)只列出能力描述中标明支持 `tool_calling` 和文本输入输出的模型，并在详情视图中显示上下文窗口大小及所支持的功能。

> [accordion] 更新或覆盖模型能力数据
>
> 如果模型能力数据缺失、过时或有误，可以修改这些数据。
>
> **方式 1：立即修正**
>
> 实例化聊天模型时，可以传入任意有效的能力描述：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> const customProfile = {
> maxInputTokens: 100_000,
> toolCalling: true,
> structuredOutput: true,
> // ...
> };
> const model = initChatModel("...", { profile: customProfile });
> ```
>
> **方式 2：修正上游数据**
>
> 数据主要来自 [models.dev](https://models.dev/)。LangChain 的[集成包](https://docs.langchain.com/oss/javascript/integrations/providers/overview.md)会把这些数据与补充字段、覆盖值合并，然后随包一起发布。
>
> 可以按以下步骤更新模型能力数据：
>
> 1. 如有需要，向 [models.dev 的 GitHub 仓库](https://github.com/sst/models.dev)提交拉取请求，更新 [models.dev](https://models.dev/) 的源数据。
> 2. 如有需要，向 LangChain 的相应[集成包](https://docs.langchain.com/oss/javascript/integrations/providers/overview.md)提交拉取请求，更新 `langchain-<package>/profiles.toml` 中的补充字段和覆盖值。

> [!WARNING]
>
> 模型能力描述是测试版功能，数据格式可能变更。

### 多模态 {#multimodal}

某些模型可以处理和返回图像、音频、视频等非文本数据。可以通过[内容块](https://docs.langchain.com/oss/javascript/langchain/messages.md#message-content)把这些数据传给模型。

> [!TIP]
>
> 所有底层模型具备多模态能力的 LangChain 聊天模型均支持：
>
> 1. 跨供应商的标准数据格式（参阅[消息指南](https://docs.langchain.com/oss/javascript/langchain/messages.md)）
> 2. OpenAI [Chat Completions](https://platform.openai.com/docs/api-reference/chat) 格式
> 3. 对应供应商的原生格式（例如，Anthropic 模型接受 Anthropic 原生格式）

详情见消息指南的[多模态部分](https://docs.langchain.com/oss/javascript/langchain/messages.md#multimodal)。

部分模型也能在响应中返回多模态数据。要求具备相应能力的模型生成这类数据时，返回的 [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage) 会包含多模态类型的内容块。

```typescript 多模态输出 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const response = await model.invoke("Create a picture of a cat");
console.log(response.contentBlocks);
// [
//   { type: "text", text: "Here's a picture of a cat" },
//   { type: "image", data: "...", mimeType: "image/jpeg" },
// ]
```

各供应商的具体能力请参阅[集成目录](https://docs.langchain.com/oss/javascript/integrations/providers/overview.md)。

### 推理 {#reasoning}

许多模型可以通过多个推理步骤得出结论，即把复杂问题拆成较小、较容易处理的步骤。

**如果底层模型支持返回推理过程**，可以把推理内容展示出来，帮助理解模型是如何得出最终答案的。

```typescript 流式输出推理内容 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const stream = await model.stream("Why do parrots have colorful feathers?");
for await (const chunk of stream) {
    const reasoningSteps = chunk.contentBlocks.filter(b => b.type === "reasoning");
    console.log(reasoningSteps.length > 0 ? reasoningSteps : chunk.text);
}
```

```typescript 完整推理输出 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const response = await model.invoke("Why do parrots have colorful feathers?");
const reasoningSteps = response.contentBlocks.filter(b => b.type === "reasoning");
console.log(reasoningSteps.map(step => step.reasoning).join(" "));
```

部分模型允许设定推理时投入的计算量，也可以关闭推理。具体设置可能以推理级别（如 `'low'` 或 `'high'`）或整数形式的 token 预算表示。

详情请参阅对应聊天模型的[集成文档](https://docs.langchain.com/oss/javascript/integrations/providers/overview.md)或 [JavaScript API 参考](https://reference.langchain.com/javascript/)。

### 本地模型 {#local-models}

LangChain 支持在自己的硬件上运行模型。这适用于数据隐私要求较高、需要调用自定义模型，或希望避免云端模型费用的场景。

[Ollama](https://docs.langchain.com/oss/javascript/integrations/chat/ollama) 是在本地运行聊天模型和嵌入模型的简便方式之一。

### 提示词缓存 {#prompt-caching}

许多供应商提供提示词缓存，可降低重复处理相同 token 的延迟和成本。可通过以下方式使用缓存：

* **供应商自动缓存**：请求命中缓存时，供应商自动按较低费用计费，无需额外配置。例如 [OpenAI](https://docs.langchain.com/oss/javascript/integrations/chat/openai.md) 和 [Gemini](https://docs.langchain.com/oss/javascript/integrations/chat/google.md)。
* **供应商提供的显式缓存控制**：可手动指定缓存点，以获得更精细的控制，或确保节省费用。具体行为取决于底层供应商及其 API。例如：
  * [`ChatOpenAI`](https://reference.langchain.com/javascript/langchain-openai/ChatOpenAI)（使用 `promptCacheKey`）
  * Anthropic 的内容块参数 [`cache_control`](https://docs.langchain.com/oss/javascript/integrations/chat/anthropic#prompt-caching)
  * [Gemini](https://docs.langchain.com/oss/javascript/integrations/chat/google.md)。

> [!WARNING]
>
> 提示词缓存通常只有在输入达到最低 token 数量后才会启用。具体要求请参阅各[供应商页面](https://docs.langchain.com/oss/javascript/integrations/chat.md)。

模型响应的[用量元数据](https://docs.langchain.com/oss/javascript/langchain/messages.md#token-usage)会记录缓存的使用情况。

### 服务端工具调用 {#server-side-tool-use}

部分供应商支持在服务端完成[工具调用](#tool-calling)循环：模型可以在一轮对话内与网页搜索、代码解释器等工具交互并分析结果。

如果模型在服务端调用工具，响应消息中会包含工具调用及其结果。读取响应的[内容块](https://docs.langchain.com/oss/javascript/langchain/messages.md#standard-content-blocks)，即可用统一格式获取服务端工具调用及其结果，无需按供应商分别解析：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { initChatModel } from "langchain";

const model = await initChatModel("gpt-5.4-mini");
const modelWithTools = model.bindTools([{ type: "web_search" }])

const message = await modelWithTools.invoke("What was a positive news story from today?");
console.log(message.contentBlocks);
```

整个过程只占一轮对话，不必像客户端[工具调用](#tool-calling)那样传回相应的 [`ToolMessage`](https://docs.langchain.com/oss/javascript/langchain/messages.md#tool-message) 对象。

可用工具和用法，请参阅相应供应商的[集成页面](https://docs.langchain.com/oss/javascript/integrations/chat.md)。

### 基础 URL 和代理设置 {#base-url-and-proxy-settings}

如果供应商实现了 OpenAI Chat Completions API，就可以为它配置自定义基础 URL。

> [!WARNING]
>
> 设置 `modelProvider: 'openai'` 或直接使用 `ChatOpenAI` 时，将遵循官方 OpenAI API 规范。路由器或代理所特有的字段可能无法提取或保留。
>
> 使用 OpenRouter 或 LiteLLM 时，建议优先查看其专用集成：
>
> * [通过 `ChatOpenRouter` 使用 OpenRouter](https://docs.langchain.com/oss/javascript/integrations/chat/openrouter)（`langchain-openrouter`）
> * [通过 `ChatLiteLLM` 或 `ChatLiteLLMRouter` 使用 LiteLLM](https://docs.langchain.com/oss/javascript/integrations/chat)（`langchain-litellm`）

> [accordion] 自定义基础 URL
>
> 许多模型供应商（例如 [Together AI](https://www.together.ai/) 和 [vLLM](https://github.com/vllm-project/vllm)）都提供与 OpenAI 兼容的 API。下方保留了上游通过 `initChatModel` 设置基础 URL 的示例。直接使用 `ChatOpenAI` 时，请使用 [`configuration.baseURL`](https://docs.langchain.com/oss/javascript/integrations/chat/openai#custom-urls)。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> model = initChatModel(
>     "MODEL_NAME",
>     {
>         modelProvider: "openai",
>         baseUrl: "BASE_URL",
>         apiKey: "YOUR_API_KEY",
>     }
> )
> ```
>
> > [!NOTE]
> >
> > 直接实例化聊天模型类时，参数名可能因供应商而异。详情请参阅对应的[参考文档](https://docs.langchain.com/oss/javascript/integrations/providers/overview.md)。

### 对数概率 {#log-probabilities}

某些模型可在初始化时设置 `logprobs`，以返回各 token 的对数概率，也就是模型赋给每个 token 的概率的对数：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const model = new ChatOpenAI({
    model: "gpt-6.1-sol",
    logprobs: true,
});

const responseMessage = await model.invoke("Why do parrots talk?");

responseMessage.response_metadata.logprobs.content.slice(0, 5);
```

### Token 用量 {#token-usage}

多家模型供应商会在调用响应中返回 token 用量。供应商提供该信息时，可以在对应模型生成的 [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage) 对象中读取。详情请参阅[消息指南](https://docs.langchain.com/oss/javascript/langchain/messages.md)。

### 调用配置 {#invocation-config}

调用模型时，可以通过 `config` 参数传入 [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig) 对象来补充配置。这让你在运行时控制执行行为、回调和元数据追踪。

下面是一些常见的配置项：

```typescript 传入调用配置 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const response = await model.invoke(
    "Tell me a joke",
    {
        runName: "joke_generation",      // Custom name for this run
        tags: ["humor", "demo"],          // Tags for categorization
        metadata: {"user_id": "123"},     // Custom metadata
        callbacks: [my_callback_handler], // Callback handlers
    }
)
```

这些配置在以下场景尤为有用：

* 使用 [LangSmith](https://docs.langchain.com/langsmith/observability.md) 追踪排查问题
* 实现自定义日志记录或监控
* 控制生产环境的资源使用
* 跟踪复杂流水线中的调用

> [accordion] 关键配置项
>
> **`runName`**：`string`。
>
> 用于在日志和追踪记录中标识本次调用。子调用不会继承此配置。
>
> **`tags`**：`string[]`。
>
> 用于在调试工具中筛选和分类的标签。所有子调用都会继承这些标签。
>
> **`metadata`**：`object`。
>
> 用于跟踪额外上下文的自定义键值对。所有子调用都会继承这些元数据。
>
> **`maxConcurrency`**：`number`。
>
> 控制 `batch()` 的最大并行调用数。
>
> **`callbacks`**：`CallbackHandler[]`。
>
> 用于监控和响应执行期间事件的处理器。
>
> **`recursionLimit`**：`number`。
>
> 链的最大递归深度，用于防止复杂流水线出现无限循环。

> [!TIP]
>
> 完整属性列表见 [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig) API 参考。

### 动态选择模型 {#dynamic-model-selection}

动态选择模型是在运行时根据当前状态和上下文决定使用哪个模型。运行时是智能体的执行环境，包含在本次执行期间保持不变的配置和上下文数据，例如用户 ID、会话详情或应用配置。状态是在执行过程中传递的数据，包括消息、自定义字段，以及需要追踪或可能被修改的信息，例如用户偏好或工具调用统计。借助这些数据，可以实现更细致的路由并优化成本。

要使用动态模型，可以创建带有 `wrapModelCall` 的中间件，在其中更改请求所用的模型：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { ChatOpenAI } from "@langchain/openai";
import { createAgent, createMiddleware } from "langchain";

const basicModel = new ChatOpenAI({ model: "gpt-5.4-mini" });
const advancedModel = new ChatOpenAI({ model: "gpt-6.1-sol" });

const dynamicModelSelection = createMiddleware({
  name: "DynamicModelSelection",
  wrapModelCall: (request, handler) => {
    // Choose model based on conversation complexity
    const messageCount = request.messages.length;

    return handler({
        ...request,
        model: messageCount > 10 ? advancedModel : basicModel,
    });
  },
});

const agent = createAgent({
  model: "gpt-5.4-mini", // Base model (used when messageCount ≤ 10)
  tools: [],
  middleware: [dynamicModelSelection],
});
```

有关中间件和进阶用法的更多信息，请参阅[中间件文档](https://docs.langchain.com/oss/javascript/langchain/middleware.md)。

> [!TIP]
>
> 模型配置详见[模型](https://docs.langchain.com/oss/javascript/langchain/models.md)。动态选择模型的常见写法见[在中间件中动态选择模型](https://docs.langchain.com/oss/javascript/langchain/middleware.md#dynamic-model)。

***

通过 MCP 将[这些文档接入](https://docs.langchain.com/use-these-docs.md)你选用的智能体，即可实时获取基于文档的回答。

你可以在 [GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/models.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
