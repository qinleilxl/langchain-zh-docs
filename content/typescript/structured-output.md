---
title: "Structured output"
titleZh: "结构化输出"
descriptionZh: "让 TypeScript 智能体按指定模式返回结构化数据，处理验证错误、重试和模型拒绝。"
source: https://docs.langchain.com/oss/javascript/langchain/structured-output
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 结构化输出

结构化输出让智能体按指定、可预测的格式返回数据。你无需解析自然语言回复，就能直接获得带类型的结构化数据。

> [!TIP]
>
> 本页介绍如何通过 `createAgent` 在智能体中使用结构化输出。如果想直接从模型获取结构化输出，无需创建智能体，请参阅[模型：结构化输出](https://docs.langchain.com/oss/javascript/langchain/models.md#structured-output)。

LangChain 的 `createAgent` 创建预构建的 ReAct 智能体，并自动处理结构化输出。你只需指定输出模式。模型生成结构化数据后，智能体会提取并验证数据，通过状态中的 `structuredResponse` 键返回结果。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
type ResponseFormat = (
    | ZodSchema<StructuredResponseT> // a Zod schema
    | StandardSchema<StructuredResponseT> // any Standard Schema library
    | Record<string, unknown> // a JSON Schema
)

const agent = createAgent({
    // ...
    responseFormat: ResponseFormat | ResponseFormat[]
})
```

## 响应格式（`responseFormat`） {#response-format}

`responseFormat` 控制智能体如何返回结构化数据。可以传入 Zod 模式、符合 [Standard Schema](https://standardschema.dev/) 规范的模式，或 JSON Schema 对象。默认使用工具调用策略，通过一次额外的工具调用来生成结构化输出。如果模型原生支持结构化输出，智能体会优先使用模型提供商的策略。

也可以将模式传给 `toolStrategy` 或 `providerStrategy`，显式指定策略：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { toolStrategy, providerStrategy } from "langchain";

const agent = createAgent({
    // use a provider strategy if supported by the model
    responseFormat: providerStrategy(z.object({ ... }))
    // or enforce a tool strategy
    responseFormat: toolStrategy(z.object({ ... }))
})
```

结构化响应保存在智能体最终状态的 `structuredResponse` 键中。

> [!TIP]
>
> 使用 `langchain>=1.1` 时，LangChain 会动态读取模型的[能力资料](https://docs.langchain.com/oss/javascript/langchain/models.md#model-profiles)，判断模型是否支持原生结构化输出。如果缺少相关资料，可以采用其他判定条件，或手动指定：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> const customProfile: ModelProfile = {
>     structuredOutput: true,
>     // ...
> }
> const model = await initChatModel("...", { profile: customProfile });
> ```
>
> 如果同时配置了工具，模型必须支持同时使用工具和结构化输出。

## 提供商策略（`providerStrategy`） {#provider-strategy}

有些提供商的模型 API 原生支持结构化输出，例如 OpenAI、xAI（Grok）、Google Gemini 和 Anthropic（Claude）。在模型支持的情况下，这是最可靠的方法。

要显式使用此策略，调用 `providerStrategy` 创建 `ProviderStrategy`：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function providerStrategy<StructuredResponseT>(
    schema: ZodSchema<StructuredResponseT> | SerializableSchema | JsonSchemaFormat
): ProviderStrategy<StructuredResponseT>
```

**`schema`**（必填）

定义结构化输出格式的模式。支持以下类型：

* **Zod 模式**：用 Zod 定义的模式。
* **Standard Schema**：符合 [Standard Schema](https://standardschema.dev/) 规范的任意模式。
* **JSON Schema**：JSON Schema 对象。

如果直接将模式传给 `createAgent` 的 `responseFormat` 选项，且模型支持原生结构化输出，LangChain 会自动选择 `ProviderStrategy`。以下示例使用 `providerStrategy` 显式指定该策略：

> [tab] Zod 模式
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, providerStrategy } from "langchain";
>
> const ContactInfo = z.object({
>     name: z.string().describe("The name of the person"),
>     email: z.string().describe("The email address of the person"),
>     phone: z.string().describe("The phone number of the person"),
> });
>
> const agent = createAgent({
>     model: "gpt-6.1-sol",
>     tools: [],
>     responseFormat: providerStrategy(ContactInfo)
> });
>
> const result = await agent.invoke({
>     messages: [{"role": "user", "content": "Extract contact info from: John Doe, john@example.com, (555) 123-4567"}]
> });
>
> console.log(result.structuredResponse);
> // { name: "John Doe", email: "john@example.com", phone: "(555) 123-4567" }
> ```

> [tab] Standard Schema
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as v from "valibot";
> import { toStandardJsonSchema } from "@valibot/to-json-schema";
> import { createAgent, providerStrategy } from "langchain";
>
> const ContactInfo = toStandardJsonSchema(
>     v.object({
>         name: v.pipe(v.string(), v.description("The name of the person")),
>         email: v.pipe(v.string(), v.description("The email address of the person")),
>         phone: v.pipe(v.string(), v.description("The phone number of the person")),
>     })
> );
>
> const agent = createAgent({
>     model: "gpt-6.1-sol",
>     tools: [],
>     responseFormat: providerStrategy(ContactInfo)
> });
>
> const result = await agent.invoke({
>     messages: [{"role": "user", "content": "Extract contact info from: John Doe, john@example.com, (555) 123-4567"}]
> });
>
> console.log(result.structuredResponse);
> // { name: "John Doe", email: "john@example.com", phone: "(555) 123-4567" }
> ```

> [tab] JSON Schema
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent, providerStrategy } from "langchain";
>
> const contactInfoSchema = {
>     "type": "object",
>     "description": "Contact information for a person.",
>     "properties": {
>         "name": {"type": "string", "description": "The name of the person"},
>         "email": {"type": "string", "description": "The email address of the person"},
>         "phone": {"type": "string", "description": "The phone number of the person"}
>     },
>     "required": ["name", "email", "phone"]
> }
>
> const agent = createAgent({
>     model: "gpt-6.1-sol",
>     tools: [],
>     responseFormat: providerStrategy(contactInfoSchema)
> });
>
> const result = await agent.invoke({
>     messages: [{"role": "user", "content": "Extract contact info from: John Doe, john@example.com, (555) 123-4567"}]
> });
>
> console.log(result.structuredResponse);
> // { name: "John Doe", email: "john@example.com", phone: "(555) 123-4567" }
> ```

提供商会强制模型输出符合模式，因此原生结构化输出更可靠，验证也更严格。模型支持时，建议优先使用。

> [!NOTE]
>
> 如果所选模型的提供商原生支持结构化输出，`responseFormat: contactInfoSchema` 与 `responseFormat: providerStrategy(contactInfoSchema)` 的效果相同。
>
> 无论采用哪种写法，如果模型不支持原生结构化输出，智能体都会回退到工具调用策略。

## 工具调用策略（`toolStrategy`） {#tool-calling-strategy}

如果模型不支持原生结构化输出，LangChain 可以通过工具调用获得同样的结果。任何支持工具调用的模型都可以使用此策略，现代模型大多支持。

要显式使用此策略，调用 `toolStrategy` 创建 `ToolStrategy`：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function toolStrategy<StructuredResponseT>(
    responseFormat:
        | JsonSchemaFormat
        | ZodSchema<StructuredResponseT>
        | SerializableSchema
        | (ZodSchema<StructuredResponseT> | SerializableSchema | JsonSchemaFormat)[]
    options?: ToolStrategyOptions
): ToolStrategy<StructuredResponseT>
```

**`responseFormat`**（必填）

定义结构化输出格式的模式。也可以传入由这些模式组成的数组，让模型选择其中一种：

* **Zod 模式**：用 Zod 定义的模式。
* **Standard Schema**：符合 [Standard Schema](https://standardschema.dev/) 规范的任意模式。
* **JSON Schema**：JSON Schema 对象。

**`options.toolMessageContent`**

生成结构化输出后，写入对话历史的工具消息可以使用自定义内容。
如果未设置，工具消息默认展示结构化响应的数据。

**`options.handleError`**

可选配置，用于自定义工具调用策略如何处理结构化输出错误。

* **`true`**（默认）：捕获此策略处理的所有错误，用默认的错误消息提示模型重试。
* **`false`**：不重试，直接抛出异常。
* **字符串**：用给定的错误消息提示模型重试。
* **`(error: ToolStrategyError) => string | Promise<string>`**：函数可以返回自定义消息，让模型按提示重试，也可以抛出错误。

> [tab] Zod 模式
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, toolStrategy } from "langchain";
>
> const ProductReview = z.object({
>     rating: z.number().min(1).max(5).optional(),
>     sentiment: z.enum(["positive", "negative"]),
>     keyPoints: z.array(z.string()).describe("The key points of the review. Lowercase, 1-3 words each."),
> });
>
> const agent = createAgent({
>     model: "gpt-6.1-sol",
>     tools: [],
>     responseFormat: toolStrategy(ProductReview)
> })
>
> const result = await agent.invoke({
>     "messages": [{"role": "user", "content": "Analyze this review: 'Great product: 5 out of 5 stars. Fast shipping, but expensive'"}]
> })
>
> console.log(result.structuredResponse);
> // { "rating": 5, "sentiment": "positive", "keyPoints": ["fast shipping", "expensive"] }
> ```

> [tab] Standard Schema
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as v from "valibot";
> import { toStandardJsonSchema } from "@valibot/to-json-schema";
> import { createAgent, toolStrategy } from "langchain";
>
> const ProductReview = toStandardJsonSchema(
>     v.object({
>         rating: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(5))),
>         sentiment: v.picklist(["positive", "negative"]),
>         keyPoints: v.pipe(v.array(v.string()), v.description("The key points of the review. Lowercase, 1-3 words each.")),
>     })
> );
>
> const agent = createAgent({
>     model: "gpt-6.1-sol",
>     tools: [],
>     responseFormat: toolStrategy(ProductReview)
> })
>
> const result = await agent.invoke({
>     messages: [{"role": "user", "content": "Analyze this review: 'Great product: 5 out of 5 stars. Fast shipping, but expensive'"}]
> })
>
> console.log(result.structuredResponse);
> // { "rating": 5, "sentiment": "positive", "keyPoints": ["fast shipping", "expensive"] }
> ```

> [tab] JSON Schema
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent, toolStrategy } from "langchain";
>
> const productReviewSchema = {
>     "type": "object",
>     "description": "Analysis of a product review.",
>     "properties": {
>         "rating": {
>             "type": ["integer", "null"],
>             "description": "The rating of the product (1-5)",
>             "minimum": 1,
>             "maximum": 5
>         },
>         "sentiment": {
>             "type": "string",
>             "enum": ["positive", "negative"],
>             "description": "The sentiment of the review"
>         },
>         "key_points": {
>             "type": "array",
>             "items": {"type": "string"},
>             "description": "The key points of the review"
>         }
>     },
>     "required": ["sentiment", "key_points"]
> }
>
> const agent = createAgent({
>     model: "gpt-6.1-sol",
>     tools: [],
>     responseFormat: toolStrategy(productReviewSchema)
> });
>
> const result = await agent.invoke({
>     messages: [{"role": "user", "content": "Analyze this review: 'Great product: 5 out of 5 stars. Fast shipping, but expensive'"}]
> })
>
> console.log(result.structuredResponse);
> // { "rating": 5, "sentiment": "positive", "keyPoints": ["fast shipping", "expensive"] }
> ```

> [tab] 联合类型（Union Types）
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, toolStrategy } from "langchain";
>
> const ProductReview = z.object({
>     rating: z.number().min(1).max(5).optional(),
>     sentiment: z.enum(["positive", "negative"]),
>     keyPoints: z.array(z.string()).describe("The key points of the review. Lowercase, 1-3 words each."),
> });
>
> const CustomerComplaint = z.object({
>     issueType: z.enum(["product", "service", "shipping", "billing"]),
>     severity: z.enum(["low", "medium", "high"]),
>     description: z.string().describe("Brief description of the complaint"),
> });
>
> const agent = createAgent({
>     model: "gpt-6.1-sol",
>     tools: [],
>     responseFormat: toolStrategy([ProductReview, CustomerComplaint])
> });
>
> const result = await agent.invoke({
>     messages: [{"role": "user", "content": "Analyze this review: 'Great product: 5 out of 5 stars. Fast shipping, but expensive'"}]
> })
>
> console.log(result.structuredResponse);
> // { "rating": 5, "sentiment": "positive", "keyPoints": ["fast shipping", "expensive"] }
> ```

### 自定义工具消息内容（`toolMessageContent`） {#custom-tool-message-content}

生成结构化输出后，`toolMessageContent` 可自定义出现在对话历史中的工具消息：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import * as z from "zod";
import { createAgent, toolStrategy } from "langchain";

const MeetingAction = z.object({
    task: z.string().describe("The specific task to be completed"),
    assignee: z.string().describe("Person responsible for the task"),
    priority: z.enum(["low", "medium", "high"]).describe("Priority level"),
});

const agent = createAgent({
    model: "gpt-6.1-sol",
    tools: [],
    responseFormat: toolStrategy(MeetingAction, {
        toolMessageContent: "Action item captured and added to meeting notes!"
    })
});

const result = await agent.invoke({
    messages: [{"role": "user", "content": "From our meeting: Sarah needs to update the project timeline as soon as possible"}]
});

console.log(result);
/**
 * {
 *   messages: [
 *     { role: "user", content: "From our meeting: Sarah needs to update the project timeline as soon as possible" },
 *     { role: "assistant", content: "Action item captured and added to meeting notes!", tool_calls: [ { name: "MeetingAction", args: { task: "update the project timeline", assignee: "Sarah", priority: "high" }, id: "call_456" } ] },
 *     { role: "tool", content: "Action item captured and added to meeting notes!", tool_call_id: "call_456", name: "MeetingAction" }
 *   ],
 *   structuredResponse: { task: "update the project timeline", assignee: "Sarah", priority: "high" }
 * }
 */
```

如果没有设置 `toolMessageContent`，工具消息会显示结构化数据：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# console.log(result);
/**
 * {
 *   messages: [
 *     ...
 *     { role: "tool", content: "Returning structured response: {'task': 'update the project timeline', 'assignee': 'Sarah', 'priority': 'high'}", tool_call_id: "call_456", name: "MeetingAction" }
 *   ],
 *   structuredResponse: { task: "update the project timeline", assignee: "Sarah", priority: "high" }
 * }
 */
```

### 错误处理 {#error-handling}

模型通过工具调用生成结构化输出时可能出错。LangChain 提供自动重试机制来处理这些错误。

#### 返回多个结构化输出时的错误 {#multiple-structured-outputs-error}

如果模型误调用了多个结构化输出工具，智能体会在 [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage) 中反馈错误，并提示模型重试：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import * as z from "zod";
import { createAgent, toolStrategy } from "langchain";

const ContactInfo = z.object({
    name: z.string().describe("Person's name"),
    email: z.string().describe("Email address"),
});

const EventDetails = z.object({
    event_name: z.string().describe("Name of the event"),
    date: z.string().describe("Event date"),
});

const agent = createAgent({
    model: "gpt-6.1-sol",
    tools: [],
    responseFormat: toolStrategy([ContactInfo, EventDetails]),
});

const result = await agent.invoke({
    messages: [
        {
        role: "user",
        content:
            "Extract info: John Doe (john@email.com) is organizing Tech Conference on March 15th",
        },
    ],
});

console.log(result);

/**
 * {
 *   messages: [
 *     { role: "user", content: "Extract info: John Doe (john@email.com) is organizing Tech Conference on March 15th" },
 *     { role: "assistant", content: "", tool_calls: [ { name: "ContactInfo", args: { name: "John Doe", email: "john@email.com" }, id: "call_1" }, { name: "EventDetails", args: { event_name: "Tech Conference", date: "March 15th" }, id: "call_2" } ] },
 *     { role: "tool", content: "Error: Model incorrectly returned multiple structured responses (ContactInfo, EventDetails) when only one is expected.\n Please fix your mistakes.", tool_call_id: "call_1", name: "ContactInfo" },
 *     { role: "tool", content: "Error: Model incorrectly returned multiple structured responses (ContactInfo, EventDetails) when only one is expected.\n Please fix your mistakes.", tool_call_id: "call_2", name: "EventDetails" },
 *     { role: "assistant", content: "", tool_calls: [ { name: "ContactInfo", args: { name: "John Doe", email: "john@email.com" }, id: "call_3" } ] },
 *     { role: "tool", content: "Returning structured response: {'name': 'John Doe', 'email': 'john@email.com'}", tool_call_id: "call_3", name: "ContactInfo" }
 *   ],
 *   structuredResponse: { name: "John Doe", email: "john@email.com" }
 * }
 */
```

#### 模式验证错误 {#schema-validation-error}

如果结构化输出不符合预期模式，智能体会反馈具体的验证错误：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import * as z from "zod";
import { createAgent, toolStrategy } from "langchain";

const ProductRating = z.object({
    rating: z.number().min(1).max(5).describe("Rating from 1-5"),
    comment: z.string().describe("Review comment"),
});

const agent = createAgent({
    model: "gpt-6.1-sol",
    tools: [],
    responseFormat: toolStrategy(ProductRating),
});

const result = await agent.invoke({
    messages: [
        {
        role: "user",
        content: "Parse this: Amazing product, 10/10!",
        },
    ],
});

console.log(result);

/**
 * {
 *   messages: [
 *     { role: "user", content: "Parse this: Amazing product, 10/10!" },
 *     { role: "assistant", content: "", tool_calls: [ { name: "ProductRating", args: { rating: 10, comment: "Amazing product" }, id: "call_1" } ] },
 *     { role: "tool", content: "Error: Failed to parse structured output for tool 'ProductRating': 1 validation error for ProductRating\nrating\n  Input should be less than or equal to 5 [type=less_than_equal, input_value=10, input_type=int].\n Please fix your mistakes.", tool_call_id: "call_1", name: "ProductRating" },
 *     { role: "assistant", content: "", tool_calls: [ { name: "ProductRating", args: { rating: 5, comment: "Amazing product" }, id: "call_2" } ] },
 *     { role: "tool", content: "Returning structured response: {'rating': 5, 'comment': 'Amazing product'}", tool_call_id: "call_2", name: "ProductRating" }
 *   ],
 *   structuredResponse: { rating: 5, comment: "Amazing product" }
 * }
 */
```

#### 错误处理策略 {#error-handling-strategies}

可以通过 `handleError` 自定义错误处理方式：

**自定义错误消息：**

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const responseFormat = toolStrategy(ProductRating, {
    handleError: "Please provide a valid rating between 1-5 and include a comment."
)

// Error message becomes:
// { role: "tool", content: "Please provide a valid rating between 1-5 and include a comment." }
```

**仅为特定异常定制错误消息：**

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { ToolInputParsingException } from "@langchain/core/tools";

const responseFormat = toolStrategy(ProductRating, {
    handleError: (error: ToolStrategyError) => {
        if (error instanceof ToolInputParsingException) {
        return "Please provide a valid rating between 1-5 and include a comment.";
        }
        return error.message;
    }
)

// Only validation errors get retried with default message:
// { role: "tool", content: "Error: Failed to parse structured output for tool 'ProductRating': ...\n Please fix your mistakes." }
```

**为多种异常分别定制错误消息：**

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const responseFormat = toolStrategy(ProductRating, {
    handleError: (error: ToolStrategyError) => {
        if (error instanceof ToolInputParsingException) {
        return "Please provide a valid rating between 1-5 and include a comment.";
        }
        if (error instanceof CustomUserError) {
        return "This is a custom user error.";
        }
        return error.message;
    }
)
```

**不处理错误：**

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const responseFormat = toolStrategy(ProductRating, {
    handleError: false  // All errors raised
)
```

#### 模型拒绝响应 {#model-refusal}

模型拒绝响应时不会返回结构化输出。使用 `providerStrategy` 时，智能体会抛出 `StructuredOutputParsingError`。使用 `toolStrategy` 时，智能体执行结束，但不会返回 `structuredResponse`。若希望两种策略都抛出 [`ModelRefusalError`](https://reference.langchain.com/javascript/langchain-core/errors/ModelRefusalError)，可以添加 [`modelRefusalMiddleware`](https://reference.langchain.com/javascript/langchain/index/modelRefusalMiddleware)：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, modelRefusalMiddleware } from "langchain";

const agent = createAgent({
  model: "claude-sonnet-5-5",
  responseFormat: ProductRating,
  middleware: [modelRefusalMiddleware()],
});
```

`modelRefusalMiddleware` 要求 `langchain>=1.6.4`。有关如何处理模型的拒绝响应，请参阅[处理模型拒绝](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md#handle-a-refusal)。

## 处理链中的解析错误 {#handle-parsing-errors-in-chains}

上述策略（包括 `handleError` 重试）适用于通过 `createAgent` 创建的智能体。使用 `.pipe()` 组合的链（例如 `prompt.pipe(model).pipe(parser)`）在输出解析失败时不会自动重试。要处理链中格式不正确的模型输出，可以采用以下方法：

* **使用模型级结构化输出**：通过 [`withStructuredOutput`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModel/withStructuredOutput) 将模式绑定到模型。如果提供商支持原生结构化输出，它会强制模型遵循模式，避免大多数解析失败。模型支持时，优先使用此方法。参阅[模型：结构化输出](https://docs.langchain.com/oss/javascript/langchain/models.md#structured-output)。
* **让模型修复格式错误的输出**：用 [`@langchain/classic`](https://www.npmjs.com/package/@langchain/classic) 提供的 `OutputFixingParser` 包装输出解析器。如果解析失败，包装后的解析器会把格式不正确的输出、解析器的格式说明和错误消息发送给模型，再解析模型修正后的响应。

> [!NOTE]
>
> `OutputFixingParser` 需要安装 `@langchain/classic`。在 LangChain v1 以前，可以从 `langchain/output_parsers` 导入它。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { OutputFixingParser } from "@langchain/classic/output_parsers";
import { StructuredOutputParser } from "@langchain/core/output_parsers";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { initChatModel } from "langchain";
import * as z from "zod";

const ProductReview = z.object({
    rating: z.number().min(1).max(5).describe("The rating of the product (1-5)"),
    sentiment: z.enum(["positive", "negative"]).describe("The sentiment of the review"),
});

const model = await initChatModel("gpt-5.4");

const baseParser = StructuredOutputParser.fromZodSchema(ProductReview);
const fixingParser = OutputFixingParser.fromLLM(model, baseParser);

const prompt = ChatPromptTemplate.fromMessages([
    ["system", "Analyze the product review.\n{format_instructions}"],
    ["user", "{review}"],
]);

const chain = prompt.pipe(model).pipe(fixingParser);

const result = await chain.invoke({
    review: "Great product, 5 stars! Fast shipping, but expensive.",
    format_instructions: baseParser.getFormatInstructions(),
});
// { rating: 5, sentiment: "positive" }
```

只有首次解析失败时，包装后的解析器才会调用模型进行修复。如果输出格式正确，不会增加模型调用次数。

> [!WARNING]
>
> `OutputFixingParser` 仅在捕获到 `OutputParserException` 时才会重试，不会重试解析器直接抛出的其他异常。例如，`JsonOutputParser` 遇到无效的 JSON 时会直接抛出 `SyntaxError`，该异常会继续向上传播。请选择会抛出 `OutputParserException` 的解析器，例如 `StructuredOutputParser`。

***

可以通过 MCP [将此文档连接到你的智能体](https://docs.langchain.com/use-these-docs.md)，实时获取答案。

[在 GitHub 上编辑此页面](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/structured-output.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
