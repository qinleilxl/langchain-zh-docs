---
title: Messages
titleZh: 消息
descriptionZh: 了解 LangChain 的消息类型，以及如何处理多模态内容、工具调用和消息序列化。
source: https://docs.langchain.com/oss/javascript/langchain/messages
status: translated
---

> **文档索引**
> 在 [LangChain 文档索引](https://docs.langchain.com/llms.txt) 中查看完整的上游文档目录。
> 可以先从索引中查找相关页面。

# 消息

消息是 LangChain 中模型上下文的基本单位。它既可以是模型的输入，也可以是模型的输出，承载内容和元数据，用来记录与大语言模型交互时的对话状态。

消息对象包含以下部分：

* [**角色**](#message-types)：标识消息的类型，例如 `system` 或 `user`。
* [**内容**](#message-content)：消息本身的数据，例如文本、图片、音频或文档。
* [**元数据**](#message-metadata)：可选字段，例如响应信息、消息 ID 和令牌用量。

LangChain 提供适用于不同模型提供商的标准消息类型，不管调用哪个模型，都可以用一致的方式处理消息。

## 基本用法 {#basic-usage}

最简单的用法是创建消息对象，在[调用](https://docs.langchain.com/oss/javascript/langchain/models#invocation)模型时传入这些对象。

```typescript
import { initChatModel, HumanMessage, SystemMessage } from "langchain";

const model = await initChatModel("gpt-5-nano");

const systemMsg = new SystemMessage("You are a helpful assistant.");
const humanMsg = new HumanMessage("Hello, how are you?");

const messages = [systemMsg, humanMsg];
const response = await model.invoke(messages);  // Returns AIMessage
```

> [!TIP]
>
> 多轮对话[智能体](https://docs.langchain.com/oss/javascript/langchain/agents)会积累很长的消息历史。[LangSmith](https://docs.langchain.com/langsmith/observability) 会记录每一轮对话、工具结果和模型响应，便于检查完整对话。请按[追踪快速入门](https://docs.langchain.com/langsmith/trace-with-langchain)启用追踪。
>
> 也建议启用 [LangSmith Engine](https://docs.langchain.com/langsmith/engine)，它会监控追踪记录、发现问题并建议修复方案。

### 文本提示词 {#text-prompts}

文本提示词是字符串，适用于无须保留对话历史的简单生成任务。

```typescript
const response = await model.invoke("Write a haiku about spring");
```

**在以下情况使用文本提示词：**

* 只有一个独立请求。
* 不需要对话历史。
* 希望尽量简化代码。

### 消息式提示词 {#message-prompts}

也可以向模型传入由消息对象组成的列表。

```typescript
import { SystemMessage, HumanMessage, AIMessage } from "langchain";

const messages = [
  new SystemMessage("You are a poetry expert"),
  new HumanMessage("Write a haiku about spring"),
  new AIMessage("Cherry blossoms bloom..."),
];
const response = await model.invoke(messages);
```

**在以下情况使用消息式提示词：**

* 管理多轮对话。
* 处理图片、音频或文件等多模态内容。
* 提供系统指令。

### 字典格式 {#dictionary-format}

也可以直接用 OpenAI Chat Completions 的对象格式指定消息。

```typescript
const messages = [
  { role: "system", content: "You are a poetry expert" },
  { role: "user", content: "Write a haiku about spring" },
  { role: "assistant", content: "Cherry blossoms bloom..." },
];
const response = await model.invoke(messages);
```

## 消息类型 {#message-types}

* [系统消息](#system-message)：指导模型如何响应，为交互提供上下文。
* [用户消息](#human-message)：表示用户输入及与模型的交互。
* [AI 消息](#ai-message)：模型生成的响应，可以包含文本内容、工具调用和元数据。
* [工具消息](#tool-message)：表示[工具调用](https://docs.langchain.com/oss/javascript/langchain/models#tool-calling)的输出。

### 系统消息 {#system-message}

[`SystemMessage`](https://reference.langchain.com/javascript/langchain-core/messages/SystemMessage) 表示一组设定模型行为的初始指令。可用系统消息设定语气、定义模型角色，并为它的响应制定规则。

```typescript 基本指令
import { SystemMessage, HumanMessage, AIMessage } from "langchain";

const systemMsg = new SystemMessage("You are a helpful coding assistant.");

const messages = [
  systemMsg,
  new HumanMessage("How do I create a REST API?"),
];
const response = await model.invoke(messages);
```

```typescript 详细角色设定
import { SystemMessage, HumanMessage } from "langchain";

const systemMsg = new SystemMessage(`
You are a senior TypeScript developer with expertise in web frameworks.
Always provide code examples and explain your reasoning.
Be concise but thorough in your explanations.
`);

const messages = [
  systemMsg,
  new HumanMessage("How do I create a REST API?"),
];
const response = await model.invoke(messages);
```

***

### 用户消息 {#human-message}

[`HumanMessage`](https://reference.langchain.com/javascript/langchain-core/messages/HumanMessage) 表示用户的输入和交互，可以包含文本、图片、音频、文件及各种其他多模态[内容](#message-content)。

智能体添加非用户亲自输入的用户消息（例如对话摘要）时，可用[通知元数据](#notifications)标记该消息。

#### 文本内容 {#text-content}

```typescript 消息对象
const response = await model.invoke([
  new HumanMessage("What is machine learning?"),
]);
```

```typescript 字符串简写
const response = await model.invoke("What is machine learning?");
```

#### 消息元数据 {#message-metadata}

```typescript 添加元数据
const humanMsg = new HumanMessage({
  content: "Hello!",
  name: "alice",
  id: "msg_123",
});
```

> [!NOTE]
>
> `name` 字段的行为因提供商而异。有些会用它标识用户，有些则会忽略它。请查看该[模型提供商的文档](https://docs.langchain.com/oss/javascript/integrations/providers/overview)。

***

### AI 消息 {#ai-message}

[`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage) 表示一次模型调用的输出。它可以包含多模态数据、工具调用以及提供商特有的元数据，供之后访问。

```typescript
const response = await model.invoke("Explain AI");
console.log(typeof response);  // AIMessage
```

调用模型时，模型会返回 [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage) 对象，其中包含响应的相关元数据。

不同提供商对各类消息赋予的权重和处理方式不尽相同。有时可以手动创建 [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage)，将它加入消息历史，就像它是模型生成的一样。

```typescript
import { AIMessage, SystemMessage, HumanMessage } from "langchain";

const aiMsg = new AIMessage("I'd be happy to help you with that question!");

const messages = [
  new SystemMessage("You are a helpful assistant"),
  new HumanMessage("Can you help me?"),
  aiMsg,  // Insert as if it came from the model
  new HumanMessage("Great! What's 2+2?")
]

const response = await model.invoke(messages);
```

> [accordion] 属性
>
> **text** `string`
>
> 消息的文本内容。
>
> **content** `string | ContentBlock[]`
>
> 消息的原始内容。
>
> **contentBlocks** `ContentBlock.Standard[]`
>
> 标准化后的消息内容块。详见[消息内容](#message-content)。
>
> **tool_calls** `ToolCall[]`（可选）
>
> 模型发出的工具调用。
>
> 没有工具调用时为空。
>
> **id** `string`
>
> 消息的唯一标识符，由 LangChain 自动生成或由提供商在响应中返回。
>
> **usage_metadata** `UsageMetadata`（可选）
>
> 消息用量元数据；可用时会包含令牌数。详见 [`UsageMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/UsageMetadata)。
>
> **response_metadata** `ResponseMetadata`（可选）
>
> 消息的响应元数据。

#### 工具调用 {#tool-calls}

当模型发出[工具调用](https://docs.langchain.com/oss/javascript/langchain/models#tool-calling)时，这些调用会包含在 [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage) 中：

```typescript
const modelWithTools = model.bindTools([getWeather]);
const response = await modelWithTools.invoke("What's the weather in Paris?");

for (const toolCall of response.tool_calls) {
  console.log(`Tool: ${toolCall.name}`);
  console.log(`Args: ${toolCall.args}`);
  console.log(`ID: ${toolCall.id}`);
}
```

推理、引文等其他结构化数据也可能出现在[消息内容](#message-content)中。

#### 令牌用量 {#token-usage}

[`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage) 可在 [`usage_metadata`](https://reference.langchain.com/javascript/langchain-core/messages/UsageMetadata) 字段中保存令牌数及其他用量元数据：

```typescript
import { initChatModel } from "langchain";

const model = await initChatModel("gpt-5-nano");

const response = await model.invoke("Hello!");
console.log(response.usage_metadata);
```

```json
{
  "output_tokens": 304,
  "input_tokens": 8,
  "total_tokens": 312,
  "input_token_details": {
    "cache_read": 0
  },
  "output_token_details": {
    "reasoning": 256
  }
}
```

详见 [`UsageMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/UsageMetadata)。

#### Finish reason（结束原因） {#finish-reason}

> [!NOTE]
> 这些字段需要 `@langchain/core>=1.5.0`，且所用集成必须支持映射结束原因，例如 `@langchain/openai>=1.8.5`、`@langchain/anthropic>=1.6.6`、`@langchain/google-genai>=2.3.7` 或 `@langchain/aws>=1.5.3`。

`AIMessage` 的 `response_metadata` 记录模型为什么停止生成：

| 字段 | 含义 |
| --- | --- |
| `finish_reason` | 供应商原始值，例如 Anthropic 的 `end_turn` 或 Gemini 的 `MAX_TOKENS`。 |
| `normalized_finish_reason` | 将不同供应商的原始原因映射到下表中的统一取值。 |
| `finish_state` | 仅 Anthropic：`complete` 表示本轮结束；`suspended` 对应 `pause_turn`，调用方需要再发一次请求来继续本轮。 |

| `normalized_finish_reason` | 含义 |
| --- | --- |
| `stop` | 模型已完成回答。 |
| `length` | 输出达到 token 上限。 |
| `context_exceeded` | 对话超过上下文窗口限制。 |
| `tool_call` | 模型正在请求调用工具。 |
| `content_filter` | 供应商的安全或策略过滤器拦截了输出。 |
| `refusal` | 模型拒绝回答，消息中也有 [`refusal` 内容块](#content-block-reference)。 |
| `error` | 响应以错误状态结束，但仍返回了输出。 |
| `other` | LangChain 无法映射供应商返回的值，可查看 `finish_reason`。 |

如果要统一处理不同供应商的相同结果，读取 `normalized_finish_reason`；需要供应商原始值时，读取 `finish_reason`：

```typescript
const response = await model.invoke("Hello!");
if (response.response_metadata.normalized_finish_reason === "length") {
  // Retry with a higher token limit, or continue the answer
}
```

这些字段由供应商集成设置。如果集成不映射结束原因，或供应商没有报告，就可能没有这些字段。字段会出现在 `invoke` 返回的完整消息及事件流组装后的消息中，不会出现在 `stream` 逐个返回的消息片段中。

#### 流式传输与消息片段 {#streaming-and-chunks}

流式传输时会收到 [`AIMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk) 对象，可以把这些片段合并成一条完整消息：

```typescript
import { AIMessageChunk } from "langchain";

let finalChunk: AIMessageChunk | undefined;
for (const chunk of chunks) {
  finalChunk = finalChunk ? finalChunk.concat(chunk) : chunk;
}
```

> [!NOTE]
>
> 延伸阅读：
>
> * [流式接收聊天模型的令牌](https://docs.langchain.com/oss/javascript/langchain/models#stream)
> * [流式接收智能体的令牌、步骤或两者](https://docs.langchain.com/oss/javascript/langchain/streaming)

***

### 工具消息 {#tool-message}

对于支持[工具调用](https://docs.langchain.com/oss/javascript/langchain/models#tool-calling)的模型，AI 消息可以包含工具调用。工具消息用于将一次工具执行的结果传回模型。

[工具](https://docs.langchain.com/oss/javascript/langchain/tools)可以直接生成 [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage) 对象。下面是一个简单示例。详见[工具指南](https://docs.langchain.com/oss/javascript/langchain/tools)。

如果中间件不执行工具，而是自行创建工具消息，也可以用[通知元数据](#notifications)标记该消息。例如，[人工介入中间件](/docs/typescript/human-in-the-loop/#interrupt-decision-types)会标记 `reject` 或 `respond` 决策生成的工具消息。

```typescript
import { AIMessage, ToolMessage } from "langchain";

const aiMessage = new AIMessage({
  content: [],
  tool_calls: [{
    name: "get_weather",
    args: { location: "San Francisco" },
    id: "call_123"
  }]
});

const toolMessage = new ToolMessage({
  content: "Sunny, 72°F",
  tool_call_id: "call_123"
});

const messages = [
  new HumanMessage("What's the weather in San Francisco?"),
  aiMessage,  // Model's tool call
  toolMessage,  // Tool execution result
];

const response = await model.invoke(messages);  // Model processes the result
```

> [accordion] 属性
>
> **content** `string` *必填*
>
> 转换为字符串的工具调用输出。
>
> **tool\_call\_id** `string` *必填*
>
> 此消息所响应的工具调用的 ID。它必须与 [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage) 中对应工具调用的 ID 相同。
>
> **name** `string` *必填*
>
> 被调用的工具名称。
>
> **artifact**（可选）
>
> 不发送给模型、但可通过程序访问的附加数据。

> [!NOTE]
>
> `artifact` 字段用于保存不发送给模型、但可通过程序访问的补充数据。可以用它保存原始结果、调试信息或供下游处理使用的数据，避免这些数据占用模型的上下文。
>
> > [accordion] 示例：用 artifact 保存检索元数据
> >
> > 例如，[检索工具](https://docs.langchain.com/oss/javascript/deepagents/retrieval)可以从文档中检索一段内容供模型参考。消息的 `content` 保存模型参考的文本，而 `artifact` 可以保存文档标识符或其他供应用使用的元数据，例如用于渲染页面的数据。见下例：
> >
> > ```typescript
> > import { ToolMessage } from "langchain";
> >
> > // Artifact available downstream
> > const artifact = { document_id: "doc_123", page: 0 };
> >
> > const toolMessage = new ToolMessage({
> >   content: "It was the best of times, it was the worst of times.",
> >   tool_call_id: "call_123",
> >   name: "search_books",
> >   artifact
> > });
> > ```
> >
> > 有关如何用 LangChain 构建检索[智能体](https://docs.langchain.com/oss/javascript/langchain/agents)的完整示例，请参阅 [RAG 教程](https://docs.langchain.com/oss/javascript/deepagents/rag)。

***

## 消息内容 {#message-content}

消息内容是发送给模型的数据。消息的 `content` 属性采用宽松类型，支持字符串和无固定结构的对象列表，例如字典。这样，LangChain 聊天模型便可以直接使用提供商原生的数据结构，例如[多模态](#multimodal)内容和其他数据。

LangChain 也为文本、推理、引文、多模态数据、服务端工具调用等消息内容提供了专用类型。详见下文的[内容块](#standard-content-blocks)。

LangChain 聊天模型通过 `content` 属性接收消息内容。

这个属性可以包含以下任意一种值：

1. 字符串。
2. 采用提供商原生格式的内容块列表。
3. [LangChain 标准内容块](#standard-content-blocks)列表。

下面是一个使用[多模态](#multimodal)输入的示例：

```typescript
import { HumanMessage } from "langchain";

// String content
const humanMessage = new HumanMessage("Hello, how are you?");

// Provider-native format (e.g., OpenAI)
const humanMessage = new HumanMessage({
  content: [
    { type: "text", text: "Hello, how are you?" },
    {
      type: "image_url",
      image_url: { url: "https://example.com/image.jpg" },
    },
  ],
});

// List of standard content blocks
const humanMessage = new HumanMessage({
  contentBlocks: [
    { type: "text", text: "Hello, how are you?" },
    { type: "image", url: "https://example.com/image.jpg" },
  ],
});
```

### 标准内容块 {#standard-content-blocks}

LangChain 提供了一套跨提供商通用的消息内容表示方式。

消息对象的 `contentBlocks` 属性会按需把 `content` 解析为标准、类型安全的结构。例如，[`ChatAnthropic`](https://docs.langchain.com/oss/javascript/integrations/chat/anthropic) 或 [`ChatOpenAI`](https://docs.langchain.com/oss/javascript/integrations/chat/openai) 生成的消息，会分别包含符合各自提供商格式的 `thinking` 或 `reasoning` 块，但访问该属性时，两种格式都会解析为统一的 [`ReasoningContentBlock`](#content-block-reference)：

> [tab] Anthropic
>
> ```typescript
> import { AIMessage } from "@langchain/core/messages";
>
> const message = new AIMessage({
>   content: [
>     {
>       "type": "thinking",
>       "thinking": "...",
>       "signature": "WaUjzkyp...",
>     },
>     {
>       "type":"text",
>       "text": "...",
>       "id": "msg_abc123",
>     },
>   ],
>   response_metadata: { model_provider: "anthropic" },
> });
>
> console.log(message.contentBlocks);
> ```

> [tab] OpenAI
>
> ```typescript
> import { AIMessage } from "@langchain/core/messages";
>
> const message = new AIMessage({
>   content: [
>     {
>       "type": "reasoning",
>       "id": "rs_abc123",
>       "summary": [
>         {"type": "summary_text", "text": "summary 1"},
>         {"type": "summary_text", "text": "summary 2"},
>       ],
>     },
>     {"type": "text", "text": "..."},
>   ],
>   response_metadata: { model_provider: "openai" },
> });
>
> console.log(message.contentBlocks);
> ```

请参阅[集成指南](https://docs.langchain.com/oss/javascript/integrations/providers/overview)，了解如何开始使用所选的推理服务。

> [!NOTE]
>
> **序列化标准内容**
>
> 如果 LangChain 之外的应用需要读取标准内容块，可以把内容块直接存入消息内容。
>
> 将环境变量 `LC_OUTPUT_VERSION` 设为 `v1`，或用 `outputVersion: "v1"` 初始化任意聊天模型，即可启用这种方式：
>
> ```typescript
> import { initChatModel } from "langchain";
>
> const model = await initChatModel(
>   "gpt-5-nano",
>   { outputVersion: "v1" }
> );
> ```

### 多模态 {#multimodal}

**多模态**是指能够处理不同形式的数据，例如文本、音频、图像和视频。LangChain 为这些数据提供了可以跨提供商使用的标准类型。

[聊天模型](https://docs.langchain.com/oss/javascript/langchain/models)可以接收多模态输入，也可以生成多模态输出。以下是一些多模态输入消息的简短示例。

> [!NOTE]
>
> 附加字段可以放在内容块的顶层，也可以嵌套在 `"extras": {"key": value}` 中。
>
> 例如，[OpenAI](https://docs.langchain.com/oss/javascript/integrations/chat/openai) 要求为 PDF 提供文件名。具体要求请查看所选模型的[提供商页面](https://docs.langchain.com/oss/javascript/integrations/providers/overview)。

> [tab] 图像输入
>
> ```typescript
> // From URL
> const message = new HumanMessage({
>   content: [
>     { type: "text", text: "Describe the content of this image." },
>     {
>       type: "image",
>       source_type: "url",
>       url: "https://example.com/path/to/image.jpg"
>     },
>   ],
> });
>
> // From base64 data
> const message = new HumanMessage({
>   content: [
>     { type: "text", text: "Describe the content of this image." },
>     {
>       type: "image",
>       source_type: "base64",
>       mime_type: "image/jpeg",
>       data: "AAAAIGZ0eXBtcDQyAAAAAGlzb21tcDQyAAACAGlzb2...",
>     },
>   ],
> });
>
> // From provider-managed File ID
> const message = new HumanMessage({
>   content: [
>     { type: "text", text: "Describe the content of this image." },
>     { type: "image", source_type: "id", id: "file-abc123" },
>   ],
> });
> ```

> [tab] PDF 文档输入
>
> ```typescript
> // From URL
> const message = new HumanMessage({
>   content: [
>     { type: "text", text: "Describe the content of this document." },
>     { type: "file", source_type: "url", url: "https://example.com/path/to/document.pdf", mime_type: "application/pdf" },
>   ],
> });
>
> // From base64 data
> const message = new HumanMessage({
>   content: [
>     { type: "text", text: "Describe the content of this document." },
>     {
>       type: "file",
>       source_type: "base64",
>       data: "AAAAIGZ0eXBtcDQyAAAAAGlzb21tcDQyAAACAGlzb2...",
>       mime_type: "application/pdf",
>     },
>   ],
> });
>
> // From provider-managed File ID
> const message = new HumanMessage({
>   content: [
>     { type: "text", text: "Describe the content of this document." },
>     { type: "file", source_type: "id", id: "file-abc123" },
>   ],
> });
> ```

> [tab] 音频输入
>
> ```typescript
> // From base64 data
> const message = new HumanMessage({
>   content: [
>     { type: "text", text: "Describe the content of this audio." },
>     {
>       type: "audio",
>       source_type: "base64",
>       data: "AAAAIGZ0eXBtcDQyAAAAAGlzb21tcDQyAAACAGlzb2...",
>     },
>   ],
> });
>
> // From provider-managed File ID
> const message = new HumanMessage({
>   content: [
>     { type: "text", text: "Describe the content of this audio." },
>     { type: "audio", source_type: "id", id: "file-abc123" },
>   ],
> });
> ```

> [tab] 视频输入
>
> ```typescript
> // From base64 data
> const message = new HumanMessage({
>   content: [
>     { type: "text", text: "Describe the content of this video." },
>     {
>       type: "video",
>       source_type: "base64",
>       data: "AAAAIGZ0eXBtcDQyAAAAAGlzb21tcDQyAAACAGlzb2...",
>     },
>   ],
> });
>
> // From provider-managed File ID
> const message = new HumanMessage({
>   content: [
>     { type: "text", text: "Describe the content of this video." },
>     { type: "video", source_type: "id", id: "file-abc123" },
>   ],
> });
> ```

> [!WARNING]
>
> 并非所有模型都支持所有文件类型。请查阅[模型提供商的文档](https://docs.langchain.com/oss/javascript/integrations/providers/overview)，了解支持的文件格式和大小限制。

### 内容块参考 {#content-block-reference}

无论是在创建消息时提供内容块，还是通过 `contentBlocks` 读取，内容块都表示为一组有类型的对象。列表中的每一项都必须符合以下某种块类型：

> [accordion] 核心类型
>
> > [accordion] ContentBlock.Text
> >
> > **用途：**标准文本输出。
> >
> > **type** `string` *必填*
> >
> > 固定为 `"text"`。
> >
> > **text** `string` *必填*
> >
> > 文本内容。
> >
> > **annotations** `Citation[]`
> >
> > 文本的注释列表。
> >
> > **示例：**
> >
> > ```typescript
> > {
> >     type: "text",
> >     text: "Hello world",
> >     annotations: []
> > }
> > ```
>
> > [accordion] ContentBlock.Reasoning
> >
> > **用途：**模型的推理步骤。
> >
> > **type** `string` *必填*
> >
> > 固定为 `"reasoning"`。
> >
> > **reasoning** `string` *必填*
> >
> > 推理内容。
> >
> > **示例：**
> >
> > ```typescript
> > {
> >     type: "reasoning",
> >     reasoning: "The user is asking about..."
> > }
> > ```
>
> > [accordion] ContentBlock.Refusal
> >
> > **用途：**表示模型提供商明确报告的拒绝，例如 OpenAI 的 `refusal` 内容片段、Anthropic 的 `stop_reason: "refusal"`，或 Gemini 因安全限制停止生成的原因。LangChain 不会识别模型以普通文本写出的拒绝。需要 `@langchain/core>=1.3.7`。
> >
> > **type** `string` *必填*
> >
> > 固定为 `"refusal"`。
> >
> > **refusal** `string` *必填*
> >
> > 拒绝消息。如果提供商未发送消息，则为空字符串。
> >
> > **extras** `object`
> >
> > 提供商附带的特有数据，例如 Anthropic 的拒绝类别（`category`）或 Gemini 的 `finishReason`。
> >
> > **示例：**
> >
> > ```typescript
> > {
> >     type: "refusal",
> >     refusal: "",
> >     extras: { category: "cyber" }
> > }
> > ```

> [accordion] 多模态
>
> > [accordion] ContentBlock.Multimodal.Image
> >
> > **用途：**图像数据。
> >
> > **type** `string` *必填*
> >
> > 固定为 `"image"`。
> >
> > **url** `string`
> >
> > 指向图像所在位置的 URL。
> >
> > **data** `string`
> >
> > 用 Base64 编码的图像数据。
> >
> > **fileId** `string`
> >
> > 图像在外部文件存储系统中的引用，例如 OpenAI 或 Anthropic 的 Files API 中的文件 ID。
> >
> > **mimeType** `string`
> >
> > 图像的 [MIME 类型](https://www.iana.org/assignments/media-types/media-types.xhtml#image)，例如 `image/jpeg` 或 `image/png`。使用 Base64 数据时必填。
>
> > [accordion] ContentBlock.Multimodal.Audio
> >
> > **用途：**音频数据。
> >
> > **type** `string` *必填*
> >
> > 固定为 `"audio"`。
> >
> > **url** `string`
> >
> > 指向音频所在位置的 URL。
> >
> > **data** `string`
> >
> > 用 Base64 编码的音频数据。
> >
> > **fileId** `string`
> >
> > 音频在外部文件存储系统中的引用，例如 OpenAI 或 Anthropic 的 Files API 中的文件 ID。
> >
> > **mimeType** `string`
> >
> > 音频的 [MIME 类型](https://www.iana.org/assignments/media-types/media-types.xhtml#audio)，例如 `audio/mpeg` 或 `audio/wav`。使用 Base64 数据时必填。
>
> > [accordion] ContentBlock.Multimodal.Video
> >
> > **用途：**视频数据。
> >
> > **type** `string` *必填*
> >
> > 固定为 `"video"`。
> >
> > **url** `string`
> >
> > 指向视频所在位置的 URL。
> >
> > **data** `string`
> >
> > 用 Base64 编码的视频数据。
> >
> > **fileId** `string`
> >
> > 视频在外部文件存储系统中的引用，例如 OpenAI 或 Anthropic 的 Files API 中的文件 ID。
> >
> > **mimeType** `string`
> >
> > 视频的 [MIME 类型](https://www.iana.org/assignments/media-types/media-types.xhtml#video)，例如 `video/mp4` 或 `video/webm`。使用 Base64 数据时必填。
>
> > [accordion] ContentBlock.Multimodal.File
> >
> > **用途：**通用文件，如 PDF。
> >
> > **type** `string` *必填*
> >
> > 固定为 `"file"`。
> >
> > **url** `string`
> >
> > 指向文件所在位置的 URL。
> >
> > **data** `string`
> >
> > 用 Base64 编码的文件数据。
> >
> > **fileId** `string`
> >
> > 文件在外部文件存储系统中的引用，例如 OpenAI 或 Anthropic 的 Files API 中的文件 ID。
> >
> > **mimeType** `string`
> >
> > 文件的 [MIME 类型](https://www.iana.org/assignments/media-types/media-types.xhtml)，例如 `application/pdf`。使用 Base64 数据时必填。
>
> > [accordion] ContentBlock.Multimodal.PlainText
> >
> > **用途：**文档文本，如 `.txt` 和 `.md` 文件。
> >
> > **type** `string` *必填*
> >
> > 固定为 `"text-plain"`。
> >
> > **text** `string` *必填*
> >
> > 文本内容。
> >
> > **title** `string`
> >
> > 文本内容的标题。
> >
> > **mimeType** `string`
> >
> > 文本的 [MIME 类型](https://www.iana.org/assignments/media-types/media-types.xhtml)，例如 `text/plain` 或 `text/markdown`。

> [accordion] 工具调用
>
> > [accordion] ContentBlock.Tools.ToolCall
> >
> > **用途：**函数调用。
> >
> > **type** `string` *必填*
> >
> > 固定为 `"tool_call"`。
> >
> > **name** `string` *必填*
> >
> > 要调用的工具名称。
> >
> > **args** `object` *必填*
> >
> > 传给工具的参数。
> >
> > **id** `string` *必填*
> >
> > 本次工具调用的唯一标识符。
> >
> > **示例：**
> >
> > ```typescript
> > {
> >     type: "tool_call",
> >     name: "search",
> >     args: { query: "weather" },
> >     id: "call_123"
> > }
> > ```
>
> > [accordion] ContentBlock.Tools.ToolCallChunk
> >
> > **用途：**流式传输的工具调用片段。
> >
> > **type** `string` *必填*
> >
> > 固定为 `"tool_call_chunk"`。
> >
> > **name** `string`
> >
> > 正在调用的工具名称。
> >
> > **args** `string`
> >
> > 部分工具参数，可能是尚未接收完整的 JSON。
> >
> > **id** `string`
> >
> > 工具调用标识符。
> >
> > **index** `number | string` *必填*
> >
> > 此片段在流中的位置。
>
> > [accordion] ContentBlock.Tools.InvalidToolCall
> >
> > **用途：**格式有误的工具调用。
> >
> > **type** `string` *必填*
> >
> > 固定为 `"invalid_tool_call"`。
> >
> > **name** `string`
> >
> > 调用失败的工具名称。
> >
> > **args** `string`
> >
> > 未能解析的原始参数。
> >
> > **error** `string` *必填*
> >
> > 错误说明。
> >
> > **常见错误：**JSON 格式无效、缺少必填字段。

> [accordion] 服务端工具执行
>
> > [accordion] ContentBlock.Tools.ServerToolCall
> >
> > **用途：**在服务端执行的工具调用。
> >
> > **type** `string` *必填*
> >
> > 固定为 `"server_tool_call"`。
> >
> > **id** `string` *必填*
> >
> > 与该工具调用关联的标识符。
> >
> > **name** `string` *必填*
> >
> > 要调用的工具名称。
> >
> > **args** `string` *必填*
> >
> > 部分工具参数，可能是尚未接收完整的 JSON。
>
> > [accordion] ContentBlock.Tools.ServerToolCallChunk
> >
> > **用途：**流式传输的服务端工具调用片段。
> >
> > **type** `string` *必填*
> >
> > 固定为 `"server_tool_call_chunk"`。
> >
> > **id** `string`
> >
> > 与该工具调用关联的标识符。
> >
> > **name** `string`
> >
> > 正在调用的工具名称。
> >
> > **args** `string`
> >
> > 部分工具参数，可能是尚未接收完整的 JSON。
> >
> > **index** `number | string`
> >
> > 此片段在流中的位置。
>
> > [accordion] ContentBlock.Tools.ServerToolResult
> >
> > **用途：**搜索结果。
> >
> > **type** `string` *必填*
> >
> > 固定为 `"server_tool_result"`。
> >
> > **tool\_call\_id** `string` *必填*
> >
> > 对应的服务端工具调用的标识符。
> >
> > **id** `string`
> >
> > 与服务端工具结果关联的标识符。
> >
> > **status** `string` *必填*
> >
> > 服务端工具的执行状态：`"success"` 或 `"error"`。
> >
> > **output**
> >
> > 工具执行后的输出。

> [accordion] 提供商特有内容块
>
> > [accordion] ContentBlock.NonStandard
> >
> > **用途：**为提供商特有的数据预留扩展入口。
> >
> > **type** `string` *必填*
> >
> > 固定为 `"non_standard"`。
> >
> > **value** `object` *必填*
> >
> > 提供商特有的数据结构。
> >
> > **用法：**适用于实验性功能或提供商独有功能。
>
> 有关提供商特有的其他内容类型，请参阅各模型提供商的[参考文档](https://docs.langchain.com/oss/javascript/integrations/providers/overview)。

导入 [`ContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock) 类型后，可以单独引用上述任意一种内容块类型。

```typescript
import { ContentBlock } from "langchain";

// Text block
const textBlock: ContentBlock.Text = {
    type: "text",
    text: "Hello world",
}

// Image block
const imageBlock: ContentBlock.Multimodal.Image = {
    type: "image",
    url: "https://example.com/image.png",
    mimeType: "image/png",
}
```

> [!TIP]
>
> 有关权威的类型定义，请参阅 [API 参考](https://reference.langchain.com/javascript/langchain-core/messages)。

> [!NOTE]
>
> LangChain v1 在消息上引入了内容块属性，以统一不同提供商的内容格式，同时保持与现有代码的向后兼容性。
>
> 内容块不会取代 [`content`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage) 属性，而是提供标准化方式来访问消息内容。

## 通知 {#notifications}

智能体运行框架有时会插入并非用户亲自输入的 `HumanMessage`，例如后台任务更新或对话摘要。通知元数据用于标记这类消息，方便前端将它们与用户输入区别显示。中间件如果自行创建工具消息而不实际执行工具，也可以标记这条消息。

> [!NOTE]
>
> 通知元数据要求 `@langchain/core>=1.3.2`。标记 `ToolMessage` 需要 `@langchain/core>=1.4.2`。

`addNotificationMetadata` 返回 `HumanMessage` 或 `ToolMessage` 的副本。元数据中的 `source` 标明是哪个功能添加了这条消息，可选的 `data` 包含该功能提供的字段：

```ts
import { HumanMessage, addNotificationMetadata } from "@langchain/core/messages";

const notification = addNotificationMetadata(
  new HumanMessage("Background task t_42 finished."),
  { source: "background_job", data: { task_id: "t_42", status: "success" } },
);
```

`getNotificationMetadata` 返回通知的 `source` 和 `data`；对于其他消息则返回 `undefined`：

```ts
import { getNotificationMetadata } from "@langchain/core/messages";

for (const message of messages) {
  const metadata = getNotificationMetadata(message);
  if (metadata === undefined) {
    console.log(message.text); // A regular message
  } else {
    console.log(`[${metadata.source}]`, metadata.data);
  }
}
```

元数据不会改变消息正文：模型仍按原文读取消息。LangChain 的聊天模型集成不会把这份元数据发送给模型。任何能向该线程发送输入的人都能设置它，因此不要用它判断消息是否可信。通知也可能是工具消息；在将通知显示为用户输入前，请检查消息类型。

LangChain 的通知来源包括：

| 来源 | 添加时机 | 详情 |
| --- | --- | --- |
| `hitl_interrupt_decision` | 人工介入中间件为 `reject` 或 `respond` 决策创建工具消息时添加。`data` 包含 `decision`。 | [中断决策类型](/docs/typescript/human-in-the-loop/#interrupt-decision-types) |
| `summarization` | 摘要中间件总结对话历史时添加。 | [摘要](/docs/typescript/middleware/built-in/#summarization) |

Deep Agents 的通知来源包括：

| 来源 | 添加时机 | 详情 |
| --- | --- | --- |
| `async_subagent` | 异步子智能体任务完成、失败或等待输入时添加。`data` 是任务事件。 | [异步子智能体](/sections/deep-agents/async-subagents/#understand-the-lifecycle) |
| `summarization` | 智能体总结对话历史时添加。 | [摘要](/sections/deep-agents/context-engineering/#summarization) |
| `pinned_skill` | 智能体将固定技能加入对话时添加。 | [固定技能](/sections/deep-agents/skills/#pin-skills) |

## 序列化 {#serialization}

可以把消息序列化为普通对象以便存储，也可以把普通对象反序列化为消息实例。这有助于持久保存对话历史并恢复会话。

```ts
import { HumanMessage } from "@langchain/core/messages";
import { load } from "@langchain/core/load";

const message = new HumanMessage("What is the capital of France?");

// Serialize to a plain object
const serialized = message.toJSON();

// Deserialize back to a message object
const restored = await load<HumanMessage>(JSON.stringify(serialized));
```

> [!WARNING]
>
> **`load()` 通过实例化类和调用构造函数来反序列化数据。切勿对不可信或用户提供的输入调用 `load()`。** 只反序列化来自你所控制的来源的数据，例如自己的数据库。

## 搭配聊天模型使用 {#use-with-chat-models}

[聊天模型](https://docs.langchain.com/oss/javascript/langchain/models)接受一组消息对象作为输入，输出一条 [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage)。这类交互通常是无状态的，因此最简单的对话循环是在每次调用时传入不断增长的消息列表。

以下指南提供更多信息：

* [保存和管理对话历史](https://docs.langchain.com/oss/javascript/langchain/short-term-memory)的内置功能。
* 管理上下文窗口的策略，包括[裁剪和总结消息](https://docs.langchain.com/oss/javascript/langchain/short-term-memory#common-patterns)。

***

通过 MCP 将[这些文档](https://docs.langchain.com/use-these-docs)接入所用的智能体，即可查询并获取实时答案。

可以[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/messages.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
