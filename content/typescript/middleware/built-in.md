---
title: "Prebuilt middleware"
titleZh: "内置中间件"
descriptionZh: "了解适用于常见智能体场景的内置中间件及其配置。"
source: https://docs.langchain.com/oss/javascript/langchain/middleware/built-in
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可先用索引查找相关页面。

# 内置中间件

> 适用于智能体常见场景的内置中间件

LangChain 为常见场景提供内置中间件。它们均可用于生产环境，并可根据需求配置。

> [!NOTE]
>
> 如果使用 [Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/overview.md)（`create_deep_agent` 或 `createDeepAgent`），请改用它的[自定义](https://docs.langchain.com/oss/javascript/deepagents/customization.md#middleware) API 添加中间件。

## 通用中间件 {#provider-agnostic-middleware}

以下中间件适用于任何 LLM 提供商：

| 中间件 | 说明 |
| - | - |
| [工具重试](#tool-retry) | 按指数退避策略自动重试失败的工具调用。 |
| [模型重试](#model-retry) | 按指数退避策略自动重试失败的模型调用。 |
| [模型回退](#model-fallback) | 主模型出错时自动切换到备用模型。 |
| [模型拒绝](#model-refusal) | 模型拒绝时抛出错误，而不是把拒绝当作最终回答。 |
| [摘要](#summarization) | 接近令牌上限时自动汇总对话历史。 |
| [人工介入](#human-in-the-loop) | 暂停执行，等待人工审批工具调用。 |
| [模型调用上限](#model-call-limit) | 限制模型调用次数，防止成本过高。 |
| [工具调用上限](#tool-call-limit) | 通过限制调用次数控制工具执行。 |
| [个人身份信息检测](#pii-detection) | 检测和处理个人身份信息（PII）。 |
| [待办清单](#to-do-list) | 让智能体能规划和跟踪任务。 |
| [LLM 工具选择器](#llm-tool-selector) | 在调用主模型之前用 LLM 选择相关工具。 |
| [提供商工具搜索](#provider-tool-search) | 将工具交由提供商的服务端工具搜索按需查找。 |
| [文件系统](#filesystem-middleware) | 为智能体提供文件系统，以保存上下文和长期记忆。 |
| [子智能体中间件](#subagent) | 让智能体能够启动子智能体。 |
| [上下文编辑](#context-editing) | 裁剪或清除工具使用信息，管理对话上下文。 |
| [LLM 工具模拟器](#llm-tool-emulator) | 用 LLM 模拟工具执行，以便测试。 |

### 工具错误 {#tool-error}

### 工具重试 {#tool-retry}

按可配置的指数退避策略，自动重试失败的工具调用。适用于：

* 处理外部 API 调用的短暂故障。
* 提高依赖网络的工具的可靠性。
* 让智能体在发生临时错误时仍能妥善处理。

**API 参考：** [`toolRetryMiddleware`](https://reference.langchain.com/javascript/langchain/index/toolRetryMiddleware)

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, toolRetryMiddleware } from "langchain";

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [searchTool, databaseTool],
  middleware: [
    toolRetryMiddleware({
      maxRetries: 3,
      backoffFactor: 2.0,
      initialDelayMs: 1000,
    }),
  ],
});
```

> [accordion] 配置选项
>
> **maxRetries** `number` （默认： 2）
>
> 首次调用后的最大重试次数（默认总计尝试 3 次）。必须大于或等于 0。
>
> **tools** `(ClientTool | ServerTool | string)[]`
>
> 要应用重试逻辑的工具或工具名称数组，可选。元素可以是 `BaseTool` 实例或工具名称字符串。为 `undefined` 时应用于所有工具。
>
> **retryOn** `((error: Error) =\> boolean) | (new (...args: any[]) =\> Error)[]` （默认： (error) => getRetryable(error) ?? true）
>
> 可传入要重试的错误构造函数数组，或一个接收错误、在需要重试时返回 `true` 的函数。自 `langchain>=1.5.9` 起，默认不重试标为不可重试的错误，其他错误都会重试。
>
> **onFailure** `'error' | 'continue' | ((error: Error) =\> string)` （默认： continue）
>
> 所有重试均已用尽时的行为。可选：
>
> * `'continue'`（默认）：返回带错误详情的 `ToolMessage`，让 LLM 尝试处理故障并恢复。
> * `'error'`：重新抛出异常，停止智能体执行。
> * 自定义函数：接收异常并返回用作 `ToolMessage` 内容的字符串，可自定义错误格式。
>
> **已弃用的值：** `'raise'`（改用 `'error'`）和 `'return_message'`（改用 `'continue'`）。这些值仍可使用，但会产生警告。
>
> **backoffFactor** `number` （默认： 2.0）
>
> 指数退避乘数。每次重试等待 `initialDelayMs * (backoffFactor ** retryNumber)` 毫秒。设为 `0.0` 可使用固定延迟。必须大于或等于 0。
>
> **initialDelayMs** `number` （默认： 1000）
>
> 首次重试之前的等待时间，单位为毫秒。必须大于或等于 0。
>
> **maxDelayMs** `number` （默认： 60000）
>
> 两次重试之间的最大等待时间，单位为毫秒，用于限制指数退避增长。必须大于或等于 0。
>
> **jitter** `boolean` （默认： true）
>
> 是否为延迟添加随机抖动（`±25%`），避免大量请求同时重试。

> [accordion] 完整示例
>
> 中间件会按指数退避策略自动重试失败的工具调用。
>
> **主要配置：**
>
> * `maxRetries`：重试次数（默认：2）。
> * `backoffFactor`：指数退避乘数（默认：2.0）。
> * `initialDelayMs`：初始等待时间，单位为毫秒（默认：1000 毫秒）。
> * `maxDelayMs`：延迟增长上限（默认：60000 毫秒）。
> * `jitter`：是否加入随机抖动（默认：true）。
>
> **失败处理：**
>
> * `onFailure: "continue"`（默认）：返回错误消息。
> * `onFailure: "error"`：重新抛出异常。
> * 自定义函数：返回错误消息的函数。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent, toolRetryMiddleware } from "langchain";
> import { tool } from "@langchain/core/tools";
> import { z } from "zod";
>
> // Basic usage with default settings (2 retries, exponential backoff)
> const agent = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [searchTool, databaseTool],
>   middleware: [toolRetryMiddleware()],
> });
>
> // Retry specific exceptions only
> const retry = toolRetryMiddleware({
>   maxRetries: 4,
>   retryOn: [TimeoutError, NetworkError],
>   backoffFactor: 1.5,
> });
>
> // Custom exception filtering
> function shouldRetry(error: Error): boolean {
>   // Only retry on 5xx errors
>   if (error.name === "HTTPError" && "statusCode" in error) {
>     const statusCode = (error as any).statusCode;
>     return 500 <= statusCode && statusCode < 600;
>   }
>   return false;
> }
>
> const retryWithFilter = toolRetryMiddleware({
>   maxRetries: 3,
>   retryOn: shouldRetry,
> });
>
> // Apply to specific tools with custom error handling
> const formatError = (error: Error) =>
>   "Database temporarily unavailable. Please try again later.";
>
> const retrySpecificTools = toolRetryMiddleware({
>   maxRetries: 4,
>   tools: ["search_database"],
>   onFailure: formatError,
> });
>
> // Apply to specific tools using BaseTool instances
> const searchDatabase = tool(
>   async ({ query }) => {
>     // Search implementation
>     return results;
>   },
>   {
>     name: "search_database",
>     description: "Search the database",
>     schema: z.object({ query: z.string() }),
>   }
> );
>
> const retryWithToolInstance = toolRetryMiddleware({
>   maxRetries: 4,
>   tools: [searchDatabase], // Pass BaseTool instance
> });
>
> // Constant backoff (no exponential growth)
> const constantBackoff = toolRetryMiddleware({
>   maxRetries: 5,
>   backoffFactor: 0.0, // No exponential growth
>   initialDelayMs: 2000, // Always wait 2 seconds
> });
>
> // Raise exception on failure
> const strictRetry = toolRetryMiddleware({
>   maxRetries: 2,
>   onFailure: "error", // Re-raise exception instead of returning message
> });
> ```

#### 将错误标记为可重试 {#mark-an-error-as-retryable}

> [!NOTE]
>
> 需要 `@langchain/core>=1.2.8` 和 `langchain>=1.5.9`。

抛出错误前可为其添加标记，重试中间件会遵循这个判断。这样就不会把重试次数浪费在结果不会改变的故障上，例如无效输入或凭据被拒。

使用 `@langchain/core/errors` 中的 `stampRetryable`：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { stampRetryable } from "@langchain/core/errors";
import { tool } from "@langchain/core/tools";
import { z } from "zod";

const lookupRecord = tool(
  async ({ id }) => {
    const response = await fetch(`https://api.example.com/records/${id}`);

    if (response.status === 422) {
      // Retrying the same identifier fails the same way
      throw stampRetryable(new Error("Malformed record identifier"), false);
    }
    if (response.status === 503) {
      throw stampRetryable(new Error("Record service unavailable"), true);
    }

    return response.json();
  },
  {
    name: "lookup_record",
    description: "Look up a record by identifier",
    schema: z.object({ id: z.string() }),
  }
);
```

如果再次尝试也不会成功，请传 `false`；如果是临时故障，请传 `true`。未标记的错误会重试，因此现有工具的行为保持不变。

标记不会改变错误的类型或结构，因此仍可通过 `instanceof` 检查。使用 `getRetryable(error)` 读取标记，它会返回 `true`、`false`；若从未标记，则返回 `undefined`。

聊天模型集成已经标记了它们能识别的故障，不需要手动标记。以下错误会在第一次尝试时直接失败，不会消耗重试次数：

* **身份验证失败**：API 密钥缺失、无效或已过期。
* **权限不足**：凭据有效，但无权访问所请求的资源。
* **未知模型**：提供商无法识别模型标识符。
* **超出上下文窗口**：输入长度超过模型所能接受的范围。
* **工具结果无效**：工具结果内容块格式错误。
* **载荷过大**：请求体因大小超过限制而被提供商拒绝。
* **配额耗尽**：达到计费或用量上限，而非触发频率限制。
* **调用已取消**：中止信号终止了请求。

频率限制、超时和服务器错误仍可重试。提供商无法识别的错误不会被标记，仍按原方式重试。

### 模型重试 {#model-retry}

按可配置的指数退避策略，自动重试失败的模型调用。适用于：

* 处理模型 API 调用的短暂故障。
* 提高依赖网络的模型请求的可靠性。
* 让智能体能妥善处理暂时的模型错误。

**API 参考：** [`modelRetryMiddleware`](https://reference.langchain.com/javascript/langchain/index/modelRetryMiddleware)

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, modelRetryMiddleware } from "langchain";

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [searchTool, databaseTool],
  middleware: [
    modelRetryMiddleware({
      maxRetries: 3,
      backoffFactor: 2.0,
      initialDelayMs: 1000,
    }),
  ],
});
```

> [accordion] 配置选项
>
> **maxRetries** `number` （默认： 2）
>
> 首次调用后的最大重试次数（默认总计尝试 3 次）。必须大于或等于 0。
>
> **retryOn** `((error: Error) =\> boolean) | (new (...args: any[]) =\> Error)[]` （默认： (error) => getRetryable(error) ?? true）
>
> 可传入要重试的错误构造函数数组，或一个接收错误、在需要重试时返回 `true` 的函数。自 `langchain>=1.5.9` 起，默认不重试标为不可重试的错误，其他错误都会重试。
>
> **onFailure** `'error' | 'continue' | ((error: Error) =\> string)` （默认： continue）
>
> 所有重试均已用尽时的行为。可选：
>
> * `'continue'`（默认）：返回包含错误详情的 `AIMessage`，让智能体有机会妥善处理失败。
> * `'error'`：重新抛出异常，停止智能体执行。
> * 自定义函数：接收异常并返回用作 `AIMessage` 内容的字符串，可自定义错误格式。
>
> **backoffFactor** `number` （默认： 2.0）
>
> 指数退避乘数。每次重试等待 `initialDelayMs * (backoffFactor ** retryNumber)` 毫秒。设为 `0.0` 可使用固定延迟。必须大于或等于 0。
>
> **initialDelayMs** `number` （默认： 1000）
>
> 首次重试之前的等待时间，单位为毫秒。必须大于或等于 0。
>
> **maxDelayMs** `number` （默认： 60000）
>
> 两次重试之间的最大等待时间，单位为毫秒，用于限制指数退避增长。必须大于或等于 0。
>
> **jitter** `boolean` （默认： true）
>
> 是否为延迟添加随机抖动（`±25%`），避免大量请求同时重试。

> [accordion] 完整示例
>
> 中间件会按指数退避策略自动重试失败的模型调用。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent, modelRetryMiddleware } from "langchain";
>
> // Basic usage with default settings (2 retries, exponential backoff)
> const agent = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [searchTool],
>   middleware: [modelRetryMiddleware()],
> });
>
> class TimeoutError extends Error {
>     // ...
> }
> class NetworkError extends Error {
>     // ...
> }
>
> // Retry specific exceptions only
> const retry = modelRetryMiddleware({
>   maxRetries: 4,
>   retryOn: [TimeoutError, NetworkError],
>   backoffFactor: 1.5,
> });
>
> // Custom exception filtering
> function shouldRetry(error: Error): boolean {
>   // Only retry on rate limit errors
>   if (error.name === "RateLimitError") {
>     return true;
>   }
>   // Or check for specific HTTP status codes
>   if (error.name === "HTTPError" && "statusCode" in error) {
>     const statusCode = (error as any).statusCode;
>     return statusCode === 429 || statusCode === 503;
>   }
>   return false;
> }
>
> const retryWithFilter = modelRetryMiddleware({
>   maxRetries: 3,
>   retryOn: shouldRetry,
> });
>
> // Return error message instead of raising
> const retryContinue = modelRetryMiddleware({
>   maxRetries: 4,
>   onFailure: "continue", // Return AIMessage with error instead of throwing
> });
>
> // Custom error message formatting
> const formatError = (error: Error) =>
>   `Model call failed: ${error.message}. Please try again later.`;
>
> const retryWithFormatter = modelRetryMiddleware({
>   maxRetries: 4,
>   onFailure: formatError,
> });
>
> // Constant backoff (no exponential growth)
> const constantBackoff = modelRetryMiddleware({
>   maxRetries: 5,
>   backoffFactor: 0.0, // No exponential growth
>   initialDelayMs: 2000, // Always wait 2 seconds
> });
>
> // Raise exception on failure
> const strictRetry = modelRetryMiddleware({
>   maxRetries: 2,
>   onFailure: "error", // Re-raise exception instead of returning message
> });
> ```

### 模型回退 {#model-fallback}

主模型出错时自动切换到备用模型。适用于：

* 构建可以处理模型服务中断的智能体。
* 回退到成本更低的模型以优化成本。
* 在 OpenAI、Anthropic 等多个提供商之间提供冗余。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, modelFallbackMiddleware } from "langchain";

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [],
  middleware: [
    modelFallbackMiddleware(
      "gpt-5.4-mini",
      "claude-sonnet-4-6"
    ),
  ],
});
```

> [accordion] 配置选项
>
> 中间件接受可变数量的字符串参数，按顺序指定备用模型：
>
> **...models** `string[]` *必填*
>
> 主模型出错时依次尝试的一个或多个备用模型标识符。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> modelFallbackMiddleware(
>   "first-fallback-model",
>   "second-fallback-model",
>   // ... more models
> )
> ```

### 模型拒绝 {#model-refusal}

> [!NOTE]
>
> `modelRefusalMiddleware` 需要 `langchain>=1.6.4`。

模型拒绝时抛出 [`ModelRefusalError`](https://reference.langchain.com/javascript/langchain-core/errors/ModelRefusalError)，而不把拒绝当作智能体的最终回答。提供商会把安全策略拒绝等拒绝报告为成功响应。不使用此中间件时，智能体会像正常成功那样结束本次运行。适用于：

* 在模型拒绝时明确标记本次运行失败。
* 通过[模型回退](#model-fallback)让另一个模型重试遭到拒绝的请求。

中间件会在每个模型响应中检查 OpenAI、Anthropic 和 Gemini 模型生成的 [`refusal` 内容块](https://docs.langchain.com/oss/javascript/langchain/messages#content-block-reference)。它也能捕获无法按结构化 `responseFormat` 解析的拒绝，但不能识别模型以普通文本写出的拒绝。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import {
  createAgent,
  modelFallbackMiddleware,
  modelRefusalMiddleware,
} from "langchain";

const agent = createAgent({
  model: "claude-sonnet-5-5",
  tools: [],
  middleware: [
    modelFallbackMiddleware("openai:gpt-6.1-sol"),
    modelRefusalMiddleware(),
  ],
});
```

把 [`modelRefusalMiddleware`](https://reference.langchain.com/javascript/langchain/index/modelRefusalMiddleware) 排在 [`modelFallbackMiddleware`](https://reference.langchain.com/javascript/langchain/index/modelFallbackMiddleware) 之后，回退中间件便可捕获错误并用下一个模型重试。`modelRetryMiddleware` 不重试拒绝；其默认设置 `onFailure: "continue"` 会将错误作为最终回答返回。将它放在 `modelRefusalMiddleware` 之后，或设置 `onFailure: "error"`。使用流式传输时，模型在拒绝前发出的文本可能会先于中间件抛出的错误到达客户端。

#### 处理拒绝 {#handle-a-refusal}

选择应用在模型拒绝时的处理方式：

> [accordion] 捕获错误并继续
>
> 在调用智能体的位置捕获 [`ModelRefusalError`](https://reference.langchain.com/javascript/langchain-core/errors/ModelRefusalError)。拒绝响应不会保存到线程中，因此下一条消息可以在原模型或另一模型上正常接续对话：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent, modelRefusalMiddleware } from "langchain";
> import { ModelRefusalError } from "@langchain/core/errors";
> import { MemorySaver } from "@langchain/langgraph";
>
> const agent = createAgent({
>   model: "claude-sonnet-5-5",
>   tools: [],
>   middleware: [modelRefusalMiddleware()],
>   checkpointer: new MemorySaver(),
> });
> const config = { configurable: { thread_id: "1" } };
>
> try {
>   await agent.invoke({ messages: [{ role: "user", content: "..." }] }, config);
> } catch (error) {
>   if (!ModelRefusalError.isInstance(error)) throw error;
>   console.log(error.message); // Tell the user the request was refused
> }
>
> // The thread is still usable
> await agent.invoke(
>   { messages: [{ role: "user", content: "Try something else" }] },
>   config
> );
> ```

> [accordion] 回退到另一个模型
>
> 如上例所示，将 [`modelFallbackMiddleware`](https://reference.langchain.com/javascript/langchain/index/modelFallbackMiddleware) 放在 `modelRefusalMiddleware` 之前。模型拒绝时，回退中间件会用下一个模型重试请求。它可以来自同一提供商，也可以来自不同提供商。备用模型也可能拒绝相同请求，可同时采用另一种方式处理所有模型均拒绝的情况。

> [accordion] 回退失败后回复用户
>
> 如果所有模型都拒绝时想要向用户回复，而不让运行失败，请在 `modelFallbackMiddleware` 之前加入捕获该错误的中间件：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import {
>   AIMessage,
>   createAgent,
>   createMiddleware,
>   modelFallbackMiddleware,
>   modelRefusalMiddleware,
> } from "langchain";
> import { ModelRefusalError } from "@langchain/core/errors";
>
> const replyOnRefusal = createMiddleware({
>   name: "replyOnRefusal",
>   wrapModelCall: async (request, handler) => {
>     try {
>       return await handler(request);
>     } catch (error) {
>       if (!ModelRefusalError.isInstance(error)) throw error;
>       // Every model refused: reply to the user instead of failing the run
>       return new AIMessage("I cannot help with that request.");
>     }
>   },
> });
>
> const agent = createAgent({
>   model: "claude-sonnet-5-5",
>   tools: [],
>   middleware: [
>     replyOnRefusal,
>     modelFallbackMiddleware("openai:gpt-6.1-sol"),
>     modelRefusalMiddleware(),
>   ],
> });
> ```
>
> `claude-sonnet-5-5` 拒绝时，请求会回退到 `gpt-6.1-sol`。如果它也拒绝，`replyOnRefusal` 会返回消息。

> [accordion] 编写自定义处理逻辑
>
> 若需要其他处理方式，例如把拒绝记录到状态，或者调用 `interrupt()` 询问人工如何继续，可以不使用 `modelRefusalMiddleware`，而在自定义中间件中检查每个响应中的 [`refusal` 内容块](https://docs.langchain.com/oss/javascript/langchain/messages#content-block-reference)。详见[自定义中间件](https://docs.langchain.com/oss/javascript/langchain/middleware/custom.md)。

### 摘要 {#summarization}

接近令牌上限时自动汇总对话历史，在压缩较早上下文的同时保留最近消息。适用于：

* 超出上下文窗口的长时间对话。
* 包含大量历史的多轮对话。
* 需要保留完整对话脉络的应用。

> [!NOTE]
>
> 摘要是面向文本的上下文压缩，不会调整大小、降低采样率或以其他方式压缩图片、音频或视频载荷。`keep` 保留的最近消息仍包含原始多模态内容块。被汇总的旧多模态消息只以生成的文本摘要表示。如果应用使用大量图片，请将媒体保存在文件系统或对象存储中，再通过消息历史传递 URL 或文件引用。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, summarizationMiddleware } from "langchain";

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [weatherTool, calculatorTool],
  middleware: [
    summarizationMiddleware({
      model: "gpt-5.4-mini",
      trigger: { tokens: 4000 },
      keep: { messages: 20 },
    }),
  ],
});
```

> [accordion] 配置选项
>
> > [!TIP]
> >
> > 使用 `langchain@1.1.0` 时，下文 `trigger` 和 `keep` 的 `fraction` 条件依赖聊天模型的[能力配置数据](https://docs.langchain.com/oss/javascript/langchain/models.md#model-profiles)。如果没有这类数据，请改用其他条件或手动指定：
> >
> > ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > const customProfile: ModelProfile = {
> >     maxInputTokens: 100_000,
> >     // ...
> > }
> > model = await initChatModel("...", {
> >     profile: customProfile,
> > });
> > ```
>
> **model** `string | BaseChatModel` *必填*
>
> 用于生成摘要的模型。可传模型标识符字符串（例如 `'openai:gpt-5.4-mini'`）或 `BaseChatModel` 实例。
>
> **trigger** `object | object[]`
>
> 触发汇总的条件。可以是：
>
> * **单个条件（与逻辑）**：一个对象，所有属性必须同时满足。
>
>   ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
>   // Trigger when tokens >= 4000 AND messages >= 10
>   trigger: { tokens: 4000, messages: 10 }
>   ```
>
> * **多个条件（或逻辑）**：一组条件对象。满足任一对象的全部条件时即触发汇总。
>
>   ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
>   // Trigger when tokens >= 3000 OR messages >= 6
>   trigger: [{ tokens: 3000 }, { messages: 6 }]
>   ```
>
> 每个条件可以包含：
>
> * `fraction`（数字）：模型上下文容量的比例（0–1）。
> * `tokens`（数字）：绝对令牌数量。
> * `messages`（数字）：消息数量。
>
> 每个条件至少指定一项属性。如果未配置触发条件，不会自动汇总。
>
> **keep** `object` （默认： \{messages: 20}）
>
> 汇总后保留多少上下文。必须从下列选项中指定且仅指定一项：
>
> * `fraction`（数字）：保留的模型上下文容量比例（0–1）。
> * `tokens`（数字）：保留的绝对令牌数量。
> * `messages`（数字）：保留的最近消息数量。
>
> **tokenCounter** `function`
>
> 自定义令牌计数函数。默认按字符估算。
>
> **summaryPrompt** `string`
>
> 用于汇总的自定义提示词模板。未指定时使用内置模板。模板应包含 `{messages}` 占位符，以插入对话历史。
>
> **trimTokensToSummarize** `number` （默认： 4000）
>
> 生成摘要时可包含的最多令牌数。汇总之前会先裁剪消息，以符合此上限。
>
> **summaryPrefix** `string`
>
> 摘要消息的前缀。未提供时使用默认前缀。
>
> **maxTokensBeforeSummary** `number` *已弃用*
>
> **已弃用：** 请改用 `trigger: { tokens: value }`。它指定触发汇总的令牌阈值。
>
> **messagesToKeep** `number` *已弃用*
>
> **已弃用：** 请改用 `keep: { messages: value }`。它指定要保留的最近消息数量。

> [accordion] 完整示例
>
> 摘要中间件会跟踪消息的令牌数，并在达到阈值时自动汇总较早的消息。
>
> **触发条件**决定何时执行汇总：
>
> * 单个阈值在达到时触发。
> * 包含多个阈值的单个条件，在全部阈值达到时触发（与逻辑）。
> * 一组触发条件在满足其中任一项时触发（或逻辑）。
> * 每项阈值可用 `fraction`（模型上下文容量比例）、`tokens`（绝对令牌数量）或 `messages`（消息数量）指定。
>
> **保留条件**决定保留多少上下文（必须且只能指定一项）：
>
> * `fraction`：保留的模型上下文容量比例。
> * `tokens`：保留的绝对令牌数量。
> * `messages`：保留的最近消息数量。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent, summarizationMiddleware } from "langchain";
>
> // Single condition (AND logic): trigger if tokens >= 4000 AND messages >= 10
> const agent = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [weatherTool, calculatorTool],
>   middleware: [
>     summarizationMiddleware({
>       model: "gpt-5.4-mini",
>       trigger: { tokens: 4000, messages: 10 },
>       keep: { messages: 20 },
>     }),
>   ],
> });
>
> // Multiple conditions (OR logic): trigger if tokens >= 3000 OR messages >= 6
> const agent2 = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [weatherTool, calculatorTool],
>   middleware: [
>     summarizationMiddleware({
>       model: "gpt-5.4-mini",
>       trigger: [
>         { tokens: 3000 },
>         { messages: 6 },
>       ],
>       keep: { messages: 20 },
>     }),
>   ],
> });
>
> // Using fractional limits
> const agent3 = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [weatherTool, calculatorTool],
>   middleware: [
>     summarizationMiddleware({
>       model: "gpt-5.4-mini",
>       trigger: { fraction: 0.8 },
>       keep: { fraction: 0.3 },
>     }),
>   ],
> });
> ```

### 人工介入 {#human-in-the-loop}

在执行工具调用前暂停智能体，允许人工批准、编辑或拒绝这些调用。[人工介入](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md)适用于：

* 需要人工审批的高风险操作，如数据库写入或金融交易。
* 必须由人工监督的合规工作流。
* 依靠人工反馈引导智能体的长期对话。

默认每轮模型调用暂停一次。设置 `interruptMode: "per_call"` 后，每次工具调用都会单独暂停，按中断 ID 回答。详见[设置中断模式](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md#set-the-interrupt-mode)。

> [!WARNING]
>
> 人工介入中间件需要[检查点保存器](https://docs.langchain.com/oss/javascript/langgraph/checkpointers.md#checkpoints)来保存中断期间的状态。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, humanInTheLoopMiddleware } from "langchain";

function readEmailTool(emailId: string): string {
  /** Mock function to read an email by its ID. */
  return `Email content for ID: ${emailId}`;
}

function sendEmailTool(recipient: string, subject: string, body: string): string {
  /** Mock function to send an email. */
  return `Email sent to ${recipient} with subject '${subject}'`;
}

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [readEmailTool, sendEmailTool],
  middleware: [
    humanInTheLoopMiddleware({
      interruptOn: {
        sendEmailTool: {
          allowedDecisions: ["approve", "edit", "reject"],
        },
        readEmailTool: false,
      }
    })
  ]
});
```

> [!TIP]
>
> 完整示例、配置选项和集成模式见[人工介入文档](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md)。

观看[视频指南](https://www.youtube.com/watch?v=tdOeUVERukA)，查看人工介入中间件的实际行为。

### 模型调用上限 {#model-call-limit}

通过限制模型调用次数来防止无限循环或成本过高。适用于：

* 防止失控的智能体发出过多 API 请求。
* 为生产部署实施成本控制。
* 在指定的调用预算内测试智能体行为。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, modelCallLimitMiddleware } from "langchain";
import { MemorySaver } from "@langchain/langgraph";

const agent = createAgent({
  model: "gpt-6.1-sol",
  checkpointer: new MemorySaver(), // Required for thread limiting
  tools: [],
  middleware: [
    modelCallLimitMiddleware({
      threadLimit: 10,
      runLimit: 5,
      exitBehavior: "end",
    }),
  ],
});
```

观看[视频指南](https://www.youtube.com/watch?v=x5jLQTFXR0Y)，查看模型调用上限中间件的实际行为。

> [accordion] 配置选项
>
> **threadLimit** `number`
>
> 线程内所有运行可调用模型的最大次数。默认不限制。
>
> **runLimit** `number`
>
> 单次调用内可调用模型的最大次数。默认不限制。
>
> **exitBehavior** `string` （默认： end）
>
> 达到上限后的行为。可选 `'end'`（正常结束）或 `'error'`（抛出异常）。

### 工具调用上限 {#tool-call-limit}

通过限制工具调用次数来控制智能体执行。可以全局限制所有工具，也可以限制指定工具。适用于：

* 防止过多调用昂贵的外部 API。
* 限制网页搜索或数据库查询次数。
* 对指定工具实施频率限制。
* 防止智能体循环失控。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, toolCallLimitMiddleware } from "langchain";

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [searchTool, databaseTool],
  middleware: [
    toolCallLimitMiddleware({ threadLimit: 20, runLimit: 10 }),
    toolCallLimitMiddleware({
      toolName: "search",
      threadLimit: 5,
      runLimit: 3,
    }),
  ],
});
```

观看[视频指南](https://www.youtube.com/watch?v=oL6am5UqODY)，查看工具调用上限中间件的实际行为。

> [accordion] 配置选项
>
> **toolName** `string`
>
> 要限制的工具名称。未指定时，限制会**全局应用于所有工具**。
>
> **threadLimit** `number`
>
> 线程（对话）内所有运行可调用工具的最大次数。同一线程 ID 下的多次调用共用此计数。需要检查点保存器维护状态。`undefined` 表示无线程级上限。
>
> **runLimit** `number`
>
> 单次调用（从一条用户消息到一次回复）内可调用工具的最大次数。每收到一条新用户消息即重置。`undefined` 表示无单次运行上限。
>
> **注意：** 至少要指定 `threadLimit` 或 `runLimit` 中的一项。
>
> **exitBehavior** `string` （默认： continue）
>
> 达到上限后的行为：
>
> * `'continue'`（默认）：拦截超出上限的工具调用并返回错误消息，其他工具及模型继续运行。模型根据错误消息判断何时结束。
> * `'error'`：抛出 `ToolCallLimitExceededError` 异常，立即停止执行。
> * `'end'`：立即停止执行，并为超出上限的工具调用返回一条 ToolMessage 和一条 AI 消息。仅适用于限制单一工具；若其他工具还有待执行的调用，则抛出错误。

> [accordion] 完整示例
>
> 可指定以下上限：
>
> * **线程级上限**：整段对话的所有运行可调用的最大次数，需要检查点保存器。
> * **单次运行上限**：单次调用内可调用的最大次数，每轮重置。
>
> 退出行为：
>
> * `'continue'`（默认）：用错误消息拦截超限调用，智能体继续运行。
> * `'error'`：立即抛出异常。
> * `'end'`：返回 ToolMessage 和 AI 消息后停止，仅适用于单工具场景。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent, toolCallLimitMiddleware } from "langchain";
>
> const globalLimiter = toolCallLimitMiddleware({ threadLimit: 20, runLimit: 10 });
> const searchLimiter = toolCallLimitMiddleware({ toolName: "search", threadLimit: 5, runLimit: 3 });
> const databaseLimiter = toolCallLimitMiddleware({ toolName: "query_database", threadLimit: 10 });
> const strictLimiter = toolCallLimitMiddleware({ toolName: "scrape_webpage", runLimit: 2, exitBehavior: "error" });
>
> const agent = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [searchTool, databaseTool, scraperTool],
>   middleware: [globalLimiter, searchLimiter, databaseLimiter, strictLimiter],
> });
> ```

### 个人身份信息检测 {#pii-detection}

采用可配置的策略检测和处理对话中的个人身份信息（PII）。适用于：

* 有合规要求的医疗和金融应用。
* 需要清理日志中敏感信息的客服智能体。
* 处理用户敏感数据的应用。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, piiMiddleware } from "langchain";

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [],
  middleware: [
    piiMiddleware("email", { strategy: "redact", applyToInput: true }),
    piiMiddleware("credit_card", { strategy: "mask", applyToInput: true }),
  ],
});
```

#### 自定义 PII 类型 {#custom-pii-types}

通过提供 `detector` 参数，可创建自定义 PII 类型，检测内置类型以外、特定于用例的模式。

**三种创建自定义检测器的方法：**

1. **正则表达式字符串**：匹配简单模式。

2. **RegExp 对象**：需要进一步控制正则标志时使用。

3. **自定义函数**：实现带验证的复杂检测逻辑。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, piiMiddleware, type PIIMatch } from "langchain";

// Method 1: Regex pattern string
const agent1 = createAgent({
  model: "gpt-6.1-sol",
  tools: [],
  middleware: [
    piiMiddleware("api_key", {
      detector: "sk-[a-zA-Z0-9]{32}",
      strategy: "block",
    }),
  ],
});

// Method 2: RegExp object
const agent2 = createAgent({
  model: "gpt-6.1-sol",
  tools: [],
  middleware: [
    piiMiddleware("phone_number", {
      detector: /\+?\d{1,3}[\s.-]?\d{3,4}[\s.-]?\d{4}/,
      strategy: "mask",
    }),
  ],
});

// Method 3: Custom detector function
function detectSSN(content: string): PIIMatch[] {
  const matches: PIIMatch[] = [];
  const pattern = /\d{3}-\d{2}-\d{4}/g;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(content)) !== null) {
    const ssn = match[0];
    // Validate: first 3 digits shouldn't be 000, 666, or 900-999
    const firstThree = parseInt(ssn.substring(0, 3), 10);
    if (firstThree !== 0 && firstThree !== 666 && !(firstThree >= 900 && firstThree <= 999)) {
      matches.push({
        text: ssn,
        start: match.index ?? 0,
        end: (match.index ?? 0) + ssn.length,
      });
    }
  }
  return matches;
}

const agent3 = createAgent({
  model: "gpt-6.1-sol",
  tools: [],
  middleware: [
    piiMiddleware("ssn", {
      detector: detectSSN,
      strategy: "hash",
    }),
  ],
});
```

**自定义检测器的函数签名：**

检测器函数必须接收一个字符串（内容），并返回匹配项：

返回 `PIIMatch` 对象数组：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
interface PIIMatch {
  text: string;    // The matched text
  start: number;   // Start index in content
  end: number;      // End index in content
}

function detector(content: string): PIIMatch[] {
  return [
    { text: "matched_text", start: 0, end: 12 },
    // ... more matches
  ];
}
```

> [!TIP]
>
> 使用自定义检测器时：
>
> * 简单模式使用正则表达式字符串。
> * 需要设置标志（例如不区分大小写）时，使用 RegExp 对象。
> * 需要模式匹配以外的验证逻辑时，使用自定义函数。
> * 自定义函数可完全控制检测逻辑，也能实现复杂的验证规则。

> [accordion] 配置选项
>
> **piiType** `string` *必填*
>
> 要检测的 PII 类型。可以是内置类型（`email`、`credit_card`、`ip`、`mac_address`、`url`），也可以是自定义类型名称。
>
> **strategy** `string` （默认： redact）
>
> 检测到 PII 后的处理方式。可选：
>
> * `'block'`：检测到时抛出错误。
> * `'redact'`：替换为 `[REDACTED_TYPE]`。
> * `'mask'`：遮盖其中一部分，例如 `****-****-****-1234`。
> * `'hash'`：替换为确定性的哈希值，例如 `<email_hash:a1b2c3d4>`。
>
> **detector** `RegExp | string | function`
>
> 自定义检测器。可以是：
>
> * `RegExp`：用于匹配的正则表达式。
> * `string`：正则表达式字符串，例如 `"sk-[a-zA-Z0-9]{32}"`。
> * `function`：自定义检测器函数 `(content: string) => PIIMatch[]`。
>
> 未提供时，使用该 PII 类型对应的内置检测器。
>
> **applyToInput** `boolean` （默认： true）
>
> 调用模型前检查用户消息。
>
> **applyToOutput** `boolean` （默认： false）
>
> 调用模型后检查 AI 消息。
>
> **applyToToolResults** `boolean` （默认： false）
>
> 执行工具后检查工具结果消息。

### 待办清单 {#to-do-list}

为智能体加入任务规划与进度跟踪能力，以应对复杂的多步骤任务。适用于：

* 需要协调多个工具的复杂多步骤任务。
* 需要掌握进度的长期运行任务。

> [!NOTE]
>
> 该中间件会自动提供 `write_todos` 工具和系统提示词，引导智能体规划任务。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, todoListMiddleware } from "langchain";

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [readFile, writeFile, runTests],
  middleware: [todoListMiddleware()],
});
```

观看[视频指南](https://www.youtube.com/watch?v=dwvhZ1z_Pas)，查看待办清单中间件的实际行为。

> [accordion] 配置选项
>
> 无配置选项，使用默认设置。

### LLM 工具选择器 {#llm-tool-selector}

在调用主模型前，用 LLM 筛选相关工具。适用于：

* 智能体有十种以上工具，但每次查询只用到少数。
* 过滤不相关的工具以减少令牌用量。
* 让模型更专注，提高选择的准确率。

此中间件通过结构化输出来询问 LLM：哪些工具最适合当前查询。结构化输出模式定义了可选工具的名称和描述。模型提供商通常会在内部把这些信息加到系统提示词中。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, llmToolSelectorMiddleware } from "langchain";

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [tool1, tool2, tool3, tool4, tool5, ...],
  middleware: [
    llmToolSelectorMiddleware({
      model: "gpt-5.4-mini",
      maxTools: 3,
      alwaysInclude: ["search"],
    }),
  ],
});
```

> [accordion] 配置选项
>
> **model** `string | BaseChatModel`
>
> 用于选择工具的模型。可传模型标识符字符串（例如 `'openai:gpt-5.4-mini'`）或 `BaseChatModel` 实例。默认使用智能体的主模型。
>
> **systemPrompt** `string`
>
> 给选择模型的指令。未指定时使用内置提示词。
>
> **maxTools** `number`
>
> 最多选择多少工具。若模型选择的工具超出上限，只保留前 `maxTools` 个。未指定则不限制。
>
> **alwaysInclude** `string[]`
>
> 无论选择结果如何都要保留的工具名称，不计入 `maxTools` 上限。

### 提供商工具搜索 {#provider-tool-search}

将指定工具交给模型提供商的服务端工具搜索，让模型按需查找，而不是预先接收所有工具模式。适用于：

* 在工具很多时减少额外的上下文占用。
* 只显示相关工具，提高工具选择准确率。

> [!NOTE]
>
> 要求模型支持服务端工具搜索：Anthropic（Claude Sonnet 4+/Opus 4+/Haiku 4.5+）或 OpenAI（gpt-5.5+）。使用其他提供商会抛出错误。

**API 参考：** [`providerToolSearchMiddleware`](https://reference.langchain.com/javascript/langchain/index/providerToolSearchMiddleware)

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, providerToolSearchMiddleware } from "langchain";
import { tool } from "@langchain/core/tools";
import { z } from "zod";

const getWeather = tool(async () => "Sunny, 22C", {
  name: "get_weather",
  description: "Get the current weather for a city",
  schema: z.object({ city: z.string() }),
});

const lookupOrderStatus = tool(async () => "OUT_FOR_DELIVERY", {
  name: "lookup_order_status",
  description: "Look up the current delivery status of a customer order by ID",
  schema: z.object({ orderId: z.string() }),
});

const nicheTools = [lookupOrderStatus];

const agent = createAgent({
  model: "anthropic:claude-opus-4-8",
  tools: [getWeather, ...nicheTools],
  middleware: [
    providerToolSearchMiddleware({ searchableTools: nicheTools }),
  ],
});
```

> [accordion] 配置选项
>
> **searchableTools** `(string | StructuredToolInterface)[]`
>
> 通过名称或实例指定交由提供商的工具搜索延迟加载的工具。延迟加载的工具只有在搜索命中后才会提供给模型。构建工具时设置了 `extras.defer_loading: true` 的工具始终延迟加载，不受该选项影响。如果省略 `searchableTools`，则只延迟加载那些已经标记的工具。

> [accordion] 完整示例
>
> 中间件将 `searchableTools` 中的全部工具设为延迟加载，可按需搜索。也可以在构建工具时设置 `extras.defer_loading: true` 来启用延迟加载。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent, providerToolSearchMiddleware } from "langchain";
> import { tool } from "@langchain/core/tools";
> import { z } from "zod";
>
> // Marked `defer_loading` at construction, so it's deferred on its own —
> // no need to list it in `searchableTools`.
> const sendEmail = tool(async () => "sent", {
>   name: "send_email",
>   description: "Send an email",
>   schema: z.object({ to: z.string() }),
>   extras: { defer_loading: true },
> });
>
> const agent = createAgent({
>   model: "anthropic:claude-opus-4-8",
>   tools: [sendEmail],
>   middleware: [providerToolSearchMiddleware()],
> });
> ```

### 文件系统中间件 {#filesystem-middleware}

上下文工程是构建实用智能体的一大难点。如果使用返回结果长度不固定的工具（如 `web_search` 和 RAG），这一点尤其明显：过长的工具结果很快就会占满上下文窗口。

[Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/overview.md) 的 `FilesystemMiddleware` 提供四个工具，可读写短期记忆和长期记忆：

* `ls`：列出文件系统里的文件。
* `read_file`：读取整个文件或指定行数。
* `write_file`：向文件系统写入新文件。
* `edit_file`：编辑文件系统中已有的文件。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent } from "langchain";
import { createFilesystemMiddleware } from "deepagents";

// FilesystemMiddleware is included by default in createDeepAgent
// You can customize it if building a custom agent
const agent = createAgent({
  model: "claude-sonnet-4-6",
  middleware: [
    createFilesystemMiddleware({
      backend: undefined,  // Optional: custom backend (defaults to StateBackend)
      systemPrompt: "Write to the filesystem when...",  // Optional custom system prompt override
      customToolDescriptions: {
        ls: "Use the ls tool when...",
        read_file: "Use the read_file tool to...",
      },  // Optional: Custom descriptions for filesystem tools
    }),
  ],
});
```

#### 短期与长期文件系统 {#short-term-vs-long-term-filesystem}

默认情况下，这些工具写入图状态中的本地「文件系统」。如需跨线程持久保存，请配置 `CompositeBackend`，将特定路径（例如 `/memories/`）路由到 `StoreBackend`。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent } from "langchain";
import { createFilesystemMiddleware, CompositeBackend, StateBackend, StoreBackend } from "deepagents";
import { InMemoryStore } from "@langchain/langgraph-checkpoint";

const store = new InMemoryStore();

const agent = createAgent({
  model: "claude-sonnet-4-6",
  store,
  middleware: [
    createFilesystemMiddleware({
      backend: new CompositeBackend(
        new StateBackend(),
        { "/memories/": new StoreBackend() }
      ),
      systemPrompt: "Write to the filesystem when...", // Optional custom system prompt override
      customToolDescriptions: {
        ls: "Use the ls tool when...",
        read_file: "Use the read_file tool to...",
      }, // Optional: Custom descriptions for filesystem tools
    }),
  ],
});
```

为 `/memories/` 配置使用 `StoreBackend` 的 `CompositeBackend` 后，路径以 **/memories/** 开头的文件会写入持久存储，可跨线程保留。没有此前缀的文件仍在临时状态存储中。

### 子智能体 {#subagent}

把任务交给子智能体可以隔离上下文。主智能体（监督者）的上下文窗口不会被中间细节占据，子智能体仍可深入完成任务。

[Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/overview.md) 的子智能体中间件允许通过 `task` 工具提供子智能体。

```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool } from "langchain";
import { createAgent } from "langchain";
import { createSubAgentMiddleware } from "deepagents";
import { z } from "zod";

const getWeather = tool(
  async ({ city }: { city: string }) => {
    return `The weather in ${city} is sunny.`;
  },
  {
    name: "get_weather",
    description: "Get the weather in a city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const agent = createAgent({
  model: "google:gemini-4-hydrogen",
  middleware: [
    createSubAgentMiddleware({
      defaultModel: "claude-sonnet-4-6",
      defaultTools: [],
      subagents: [
        {
          name: "weather",
          description: "This subagent can get weather in cities.",
          systemPrompt: "Use the get_weather tool to get the weather in a city.",
          tools: [getWeather],
          model: "gpt-6.1-sol",
          middleware: [],
        },
      ],
    }),
  ],
});
```

```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool } from "langchain";
import { createAgent } from "langchain";
import { createSubAgentMiddleware } from "deepagents";
import { z } from "zod";

const getWeather = tool(
  async ({ city }: { city: string }) => {
    return `The weather in ${city} is sunny.`;
  },
  {
    name: "get_weather",
    description: "Get the weather in a city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const agent = createAgent({
  model: "openai:gpt-6.1-sol",
  middleware: [
    createSubAgentMiddleware({
      defaultModel: "claude-sonnet-4-6",
      defaultTools: [],
      subagents: [
        {
          name: "weather",
          description: "This subagent can get weather in cities.",
          systemPrompt: "Use the get_weather tool to get the weather in a city.",
          tools: [getWeather],
          model: "gpt-6.1-sol",
          middleware: [],
        },
      ],
    }),
  ],
});
```

```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool } from "langchain";
import { createAgent } from "langchain";
import { createSubAgentMiddleware } from "deepagents";
import { z } from "zod";

const getWeather = tool(
  async ({ city }: { city: string }) => {
    return `The weather in ${city} is sunny.`;
  },
  {
    name: "get_weather",
    description: "Get the weather in a city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  middleware: [
    createSubAgentMiddleware({
      defaultModel: "claude-sonnet-4-6",
      defaultTools: [],
      subagents: [
        {
          name: "weather",
          description: "This subagent can get weather in cities.",
          systemPrompt: "Use the get_weather tool to get the weather in a city.",
          tools: [getWeather],
          model: "gpt-6.1-sol",
          middleware: [],
        },
      ],
    }),
  ],
});
```

```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool } from "langchain";
import { createAgent } from "langchain";
import { createSubAgentMiddleware } from "deepagents";
import { z } from "zod";

const getWeather = tool(
  async ({ city }: { city: string }) => {
    return `The weather in ${city} is sunny.`;
  },
  {
    name: "get_weather",
    description: "Get the weather in a city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  middleware: [
    createSubAgentMiddleware({
      defaultModel: "claude-sonnet-4-6",
      defaultTools: [],
      subagents: [
        {
          name: "weather",
          description: "This subagent can get weather in cities.",
          systemPrompt: "Use the get_weather tool to get the weather in a city.",
          tools: [getWeather],
          model: "gpt-6.1-sol",
          middleware: [],
        },
      ],
    }),
  ],
});
```

```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool } from "langchain";
import { createAgent } from "langchain";
import { createSubAgentMiddleware } from "deepagents";
import { z } from "zod";

const getWeather = tool(
  async ({ city }: { city: string }) => {
    return `The weather in ${city} is sunny.`;
  },
  {
    name: "get_weather",
    description: "Get the weather in a city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  middleware: [
    createSubAgentMiddleware({
      defaultModel: "claude-sonnet-4-6",
      defaultTools: [],
      subagents: [
        {
          name: "weather",
          description: "This subagent can get weather in cities.",
          systemPrompt: "Use the get_weather tool to get the weather in a city.",
          tools: [getWeather],
          model: "gpt-6.1-sol",
          middleware: [],
        },
      ],
    }),
  ],
});
```

```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool } from "langchain";
import { createAgent } from "langchain";
import { createSubAgentMiddleware } from "deepagents";
import { z } from "zod";

const getWeather = tool(
  async ({ city }: { city: string }) => {
    return `The weather in ${city} is sunny.`;
  },
  {
    name: "get_weather",
    description: "Get the weather in a city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  middleware: [
    createSubAgentMiddleware({
      defaultModel: "claude-sonnet-4-6",
      defaultTools: [],
      subagents: [
        {
          name: "weather",
          description: "This subagent can get weather in cities.",
          systemPrompt: "Use the get_weather tool to get the weather in a city.",
          tools: [getWeather],
          model: "gpt-6.1-sol",
          middleware: [],
        },
      ],
    }),
  ],
});
```

```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool } from "langchain";
import { createAgent } from "langchain";
import { createSubAgentMiddleware } from "deepagents";
import { z } from "zod";

const getWeather = tool(
  async ({ city }: { city: string }) => {
    return `The weather in ${city} is sunny.`;
  },
  {
    name: "get_weather",
    description: "Get the weather in a city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  middleware: [
    createSubAgentMiddleware({
      defaultModel: "claude-sonnet-4-6",
      defaultTools: [],
      subagents: [
        {
          name: "weather",
          description: "This subagent can get weather in cities.",
          systemPrompt: "Use the get_weather tool to get the weather in a city.",
          tools: [getWeather],
          model: "gpt-6.1-sol",
          middleware: [],
        },
      ],
    }),
  ],
});
```

子智能体由**名称**、**描述**、**系统提示词**和**工具**定义。也可以指定自定义**模型**，或添加额外的**中间件**。如果要让子智能体通过额外的状态键与主智能体共享信息，这尤其有用。

对于较复杂的场景，也可以把自己预先构建的 LangGraph 图用作子智能体。

```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool, createAgent } from "langchain";
import { createSubAgentMiddleware, type SubAgent } from "deepagents";
import { z } from "zod";

const getWeather = tool(
  async ({ city }: { city: string }) => {
    return `The weather in ${city} is sunny.`;
  },
  {
    name: "get_weather",
    description: "Get the weather in a city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const weatherSubagent: SubAgent = {
  name: "weather",
  description: "This subagent can get weather in cities.",
  systemPrompt: "Use the get_weather tool to get the weather in a city.",
  tools: [getWeather],
  model: "google:gemini-4-hydrogen",
  middleware: [],
};

const agent = createAgent({
  model: "claude-sonnet-4-6",
  middleware: [
    createSubAgentMiddleware({
      defaultModel: "claude-sonnet-4-6",
      defaultTools: [],
      subagents: [weatherSubagent],
    }),
  ],
});
```

```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool, createAgent } from "langchain";
import { createSubAgentMiddleware, type SubAgent } from "deepagents";
import { z } from "zod";

const getWeather = tool(
  async ({ city }: { city: string }) => {
    return `The weather in ${city} is sunny.`;
  },
  {
    name: "get_weather",
    description: "Get the weather in a city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const weatherSubagent: SubAgent = {
  name: "weather",
  description: "This subagent can get weather in cities.",
  systemPrompt: "Use the get_weather tool to get the weather in a city.",
  tools: [getWeather],
  model: "openai:gpt-6.1-sol",
  middleware: [],
};

const agent = createAgent({
  model: "claude-sonnet-4-6",
  middleware: [
    createSubAgentMiddleware({
      defaultModel: "claude-sonnet-4-6",
      defaultTools: [],
      subagents: [weatherSubagent],
    }),
  ],
});
```

```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool, createAgent } from "langchain";
import { createSubAgentMiddleware, type SubAgent } from "deepagents";
import { z } from "zod";

const getWeather = tool(
  async ({ city }: { city: string }) => {
    return `The weather in ${city} is sunny.`;
  },
  {
    name: "get_weather",
    description: "Get the weather in a city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const weatherSubagent: SubAgent = {
  name: "weather",
  description: "This subagent can get weather in cities.",
  systemPrompt: "Use the get_weather tool to get the weather in a city.",
  tools: [getWeather],
  model: "anthropic:claude-sonnet-5",
  middleware: [],
};

const agent = createAgent({
  model: "claude-sonnet-4-6",
  middleware: [
    createSubAgentMiddleware({
      defaultModel: "claude-sonnet-4-6",
      defaultTools: [],
      subagents: [weatherSubagent],
    }),
  ],
});
```

```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool, createAgent } from "langchain";
import { createSubAgentMiddleware, type SubAgent } from "deepagents";
import { z } from "zod";

const getWeather = tool(
  async ({ city }: { city: string }) => {
    return `The weather in ${city} is sunny.`;
  },
  {
    name: "get_weather",
    description: "Get the weather in a city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const weatherSubagent: SubAgent = {
  name: "weather",
  description: "This subagent can get weather in cities.",
  systemPrompt: "Use the get_weather tool to get the weather in a city.",
  tools: [getWeather],
  model: "openrouter:z-ai/glm-5.2",
  middleware: [],
};

const agent = createAgent({
  model: "claude-sonnet-4-6",
  middleware: [
    createSubAgentMiddleware({
      defaultModel: "claude-sonnet-4-6",
      defaultTools: [],
      subagents: [weatherSubagent],
    }),
  ],
});
```

```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool, createAgent } from "langchain";
import { createSubAgentMiddleware, type SubAgent } from "deepagents";
import { z } from "zod";

const getWeather = tool(
  async ({ city }: { city: string }) => {
    return `The weather in ${city} is sunny.`;
  },
  {
    name: "get_weather",
    description: "Get the weather in a city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const weatherSubagent: SubAgent = {
  name: "weather",
  description: "This subagent can get weather in cities.",
  systemPrompt: "Use the get_weather tool to get the weather in a city.",
  tools: [getWeather],
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  middleware: [],
};

const agent = createAgent({
  model: "claude-sonnet-4-6",
  middleware: [
    createSubAgentMiddleware({
      defaultModel: "claude-sonnet-4-6",
      defaultTools: [],
      subagents: [weatherSubagent],
    }),
  ],
});
```

```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool, createAgent } from "langchain";
import { createSubAgentMiddleware, type SubAgent } from "deepagents";
import { z } from "zod";

const getWeather = tool(
  async ({ city }: { city: string }) => {
    return `The weather in ${city} is sunny.`;
  },
  {
    name: "get_weather",
    description: "Get the weather in a city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const weatherSubagent: SubAgent = {
  name: "weather",
  description: "This subagent can get weather in cities.",
  systemPrompt: "Use the get_weather tool to get the weather in a city.",
  tools: [getWeather],
  model: "baseten:zai-org/GLM-5.2",
  middleware: [],
};

const agent = createAgent({
  model: "claude-sonnet-4-6",
  middleware: [
    createSubAgentMiddleware({
      defaultModel: "claude-sonnet-4-6",
      defaultTools: [],
      subagents: [weatherSubagent],
    }),
  ],
});
```

```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool, createAgent } from "langchain";
import { createSubAgentMiddleware, type SubAgent } from "deepagents";
import { z } from "zod";

const getWeather = tool(
  async ({ city }: { city: string }) => {
    return `The weather in ${city} is sunny.`;
  },
  {
    name: "get_weather",
    description: "Get the weather in a city.",
    schema: z.object({
      city: z.string(),
    }),
  },
);

const weatherSubagent: SubAgent = {
  name: "weather",
  description: "This subagent can get weather in cities.",
  systemPrompt: "Use the get_weather tool to get the weather in a city.",
  tools: [getWeather],
  model: "ollama:north-mini-code-1.0",
  middleware: [],
};

const agent = createAgent({
  model: "claude-sonnet-4-6",
  middleware: [
    createSubAgentMiddleware({
      defaultModel: "claude-sonnet-4-6",
      defaultTools: [],
      subagents: [weatherSubagent],
    }),
  ],
});
```

除了用户定义的子智能体之外，主智能体始终可以使用 `general-purpose` 子智能体。它拥有与主智能体相同的指令和全部工具。它的主要用途是隔离上下文：主智能体可以将复杂任务委派给它并获得简明的答案，无需在自己的上下文中保留中间工具调用。

### 上下文编辑 {#context-editing}

达到令牌上限时，清除较早的工具调用输出并保留最近结果，以管理对话上下文。这样可避免工具调用很多的长对话占用过多上下文。适用于：

* 工具调用很多且超过令牌上限的长对话。
* 移除不再相关的旧工具输出以降低令牌成本。
* 上下文中只保留最近 N 条工具结果。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, contextEditingMiddleware, ClearToolUsesEdit } from "langchain";

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [],
  middleware: [
    contextEditingMiddleware({
      edits: [
        new ClearToolUsesEdit({
          triggerTokens: 100000,
          keep: 3,
        }),
      ],
    }),
  ],
});
```

> [accordion] 配置选项
>
> **edits** `ContextEdit[]` （默认： \[new ClearToolUsesEdit()]）
>
> 要应用的 [`ContextEdit`](https://reference.langchain.com/javascript/langchain/index/ContextEdit) 策略数组。
>
> **[`ClearToolUsesEdit`](https://reference.langchain.com/javascript/langchain/index/ClearToolUsesEdit) 选项：**
>
> **triggerTokens** `number` （默认： 100000）
>
> 触发编辑的令牌数量。对话超过该数量时会清除较早的工具输出。
>
> **clearAtLeast** `number` （默认： 0）
>
> 每次执行编辑时至少要腾出的令牌数。设为 0 时只按需清除。
>
> **keep** `number` （默认： 3）
>
> 必须保留的最近工具结果条数。这些结果不会被清除。
>
> **clearToolInputs** `boolean` （默认： false）
>
> 是否清除 AI 消息中的原始工具调用参数。设为 `true` 时，参数会替换为空对象。
>
> **excludeTools** `string[]` （默认： \[]）
>
> 不应清除的工具名称列表。这些工具的输出永远保留。
>
> **placeholder** `string` （默认： \[cleared]）
>
> 工具输出被清除后插入的占位文本，会替换原来的工具消息内容。

> [accordion] 完整示例
>
> 达到令牌上限时，中间件会应用上下文编辑策略。最常见的是 `ClearToolUsesEdit`，会清除较早的工具结果并保留最近的结果。
>
> **工作方式：**
>
> 1. 监控对话令牌数量。
> 2. 达到阈值时清除较早的工具输出。
> 3. 保留最近 N 条工具结果。
> 4. 可以选择保留工具调用参数，以补充上下文。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent, contextEditingMiddleware, ClearToolUsesEdit } from "langchain";
>
> const agent = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [searchTool, calculatorTool, databaseTool],
>   middleware: [
>     contextEditingMiddleware({
>       edits: [
>         new ClearToolUsesEdit({
>           triggerTokens: 2000,
>           keep: 3,
>           clearToolInputs: false,
>           excludeTools: [],
>           placeholder: "[cleared]",
>         }),
>       ],
>     }),
>   ],
> });
> ```

### LLM 工具模拟器 {#llm-tool-emulator}

测试时可用 LLM 模拟工具执行，以 AI 生成的响应替代真实工具调用。适用于：

* 不真正执行工具，也能测试智能体行为。
* 外部工具不可用或成本较高时开发智能体。
* 在实现真实工具之前，先搭出智能体工作流原型。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, toolEmulatorMiddleware } from "langchain";

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [getWeather, searchDatabase, sendEmail],
  middleware: [
    toolEmulatorMiddleware(), // Emulate all tools
  ],
});
```

> [accordion] 配置选项
>
> **tools** `(string | ClientTool | ServerTool)[]`
>
> 要模拟的工具名称（字符串）或工具实例列表。为 `undefined`（默认）时模拟所有工具。为空数组 `[]` 时不模拟任何工具。包含工具名称或实例时只模拟这些工具。
>
> **model** `string | BaseChatModel`
>
> 用于生成模拟工具响应的模型。可传模型标识符字符串（例如 `'google:gemini-4-hydrogen'`）或 `BaseChatModel` 实例。未指定时使用智能体的模型。

> [accordion] 完整示例
>
> 中间件用 LLM 为工具调用生成合理的模拟响应，不执行真实工具。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent, toolEmulatorMiddleware, tool } from "langchain";
> import * as z from "zod";
>
> const getWeather = tool(
>   async ({ location }) => `Weather in ${location}`,
>   {
>     name: "get_weather",
>     description: "Get the current weather for a location",
>     schema: z.object({ location: z.string() }),
>   }
> );
>
> const sendEmail = tool(
>   async ({ to, subject, body }) => "Email sent",
>   {
>     name: "send_email",
>     description: "Send an email",
>     schema: z.object({
>       to: z.string(),
>       subject: z.string(),
>       body: z.string(),
>     }),
>   }
> );
>
> // Emulate all tools (default behavior)
> const agent = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [getWeather, sendEmail],
>   middleware: [toolEmulatorMiddleware()],
> });
>
> // Emulate specific tools by name
> const agent2 = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [getWeather, sendEmail],
>   middleware: [
>     toolEmulatorMiddleware({
>       tools: ["get_weather"],
>     }),
>   ],
> });
>
> // Emulate specific tools by passing tool instances
> const agent3 = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [getWeather, sendEmail],
>   middleware: [
>     toolEmulatorMiddleware({
>       tools: [getWeather],
>     }),
>   ],
> });
>
> // Use custom model for emulation
> const agent5 = createAgent({
>   model: "gpt-6.1-sol",
>   tools: [getWeather, sendEmail],
>   middleware: [
>     toolEmulatorMiddleware({
>       model: "claude-sonnet-4-6",
>     }),
>   ],
> });
> ```

## 提供商专用中间件 {#provider-specific-middleware}

这些中间件针对特定 LLM 提供商进行了优化。完整细节与示例，请参阅相应提供商的文档。

<Card title="Anthropic" href="https://docs.langchain.com/oss/javascript/integrations/middleware/anthropic" rich>
面向 Claude 模型的提示词缓存、Bash 工具、文本编辑器、记忆和文件搜索中间件。
</Card>

<Card title="AWS" href="https://docs.langchain.com/oss/javascript/integrations/middleware/aws" rich>
面向 Amazon Bedrock 模型的提示词缓存中间件。
</Card>

***

通过 MCP 将[这套文档](https://docs.langchain.com/use-these-docs.md)连接到你选用的智能体，即可实时查询。

在 [GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/middleware/built-in.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
