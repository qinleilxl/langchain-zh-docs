---
title: testing
kind: module
source: https://reference.langchain.com/javascript/langchain-core/testing
descriptionZh: "用于测试 LangChain 聊天模型、工具调用和流式输出的测试替身及断言。"
status: translated
qualifiedName: "@langchain/core/testing"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/testing/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

可使用假聊天模型产生预设结果，用 OpenAI 形态的数据块构造流，并将断言注册到测试框架。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/testing";
```

## 函数 {#functions}

### [`fakeModel`](https://reference.langchain.com/javascript/langchain-core/testing/fakeModel) {#member-fakeModel-0}

创建测试用的 `FakeBuiltModel`。它返回可链式调用的构建器，可以预先把响应加入队列，再把模型传到任何需要聊天模型的位置。每次调用 `invoke()` 都会按先进先出的顺序消耗一条响应。

#### API 概览 {#api-summary}

| 方法或属性 | 说明 |
| --- | --- |
| `fakeModel()` | 创建新的假聊天模型，返回可链式调用的构建器。 |
| `.respond(message)` | 加入一条 `AIMessage` 或其他 `BaseMessage`，供下一次调用返回。 |
| `.respond(error)` | 加入一个 `Error`，供下一次调用抛出。 |
| `.respond(factory)` | 将函数 `(messages) => BaseMessage \| Error` 加入队列，用于动态生成响应。 |
| `.respondWithTools(toolCalls)` | 加入工具调用响应的简写。每项都需要 `name` 和 `args`，`id` 可选。 |
| `.alwaysThrow(error)` | 让每次调用都抛出此错误，不使用队列中的响应。 |
| `.structuredResponse(value)` | 设置 `.withStructuredOutput()` 返回的值。 |
| `.bindTools(tools)` | 将工具绑定到模型，返回共享响应队列和调用记录的 `RunnableBinding`。 |
| `.withStructuredOutput(schema)` | 返回一个可运行组件，调用后产生由 `.structuredResponse()` 设置的值。 |
| `.calls` | 记录每次调用的 `{ messages, options }` 数组（只读）。 |
| `.callCount` | 模型被调用的总次数。 |

### [`toContainToolCall`](https://reference.langchain.com/javascript/langchain-core/testing/toContainToolCall) {#member-toContainToolCall-1}

断言结果包含符合预期的工具调用。

### [`toHaveBeenInterrupted`](https://reference.langchain.com/javascript/langchain-core/testing/toHaveBeenInterrupted) {#member-toHaveBeenInterrupted-2}

断言运行结果包含中断。

### [`toHaveStructuredResponse`](https://reference.langchain.com/javascript/langchain-core/testing/toHaveStructuredResponse) {#member-toHaveStructuredResponse-3}

断言结果包含符合预期的结构化响应。

### [`toHaveToolCallCount`](https://reference.langchain.com/javascript/langchain-core/testing/toHaveToolCallCount) {#member-toHaveToolCallCount-4}

断言工具调用次数符合预期。

### [`toHaveToolCalls`](https://reference.langchain.com/javascript/langchain-core/testing/toHaveToolCalls) {#member-toHaveToolCalls-5}

断言结果中包含工具调用。

### [`toHaveToolMessages`](https://reference.langchain.com/javascript/langchain-core/testing/toHaveToolMessages) {#member-toHaveToolMessages-6}

断言结果中包含工具消息。

### [`asAsyncIterable`](https://reference.langchain.com/javascript/langchain-core/testing/asAsyncIterable) {#member-asAsyncIterable-7}

将测试数据按顺序作为异步可迭代对象提供。

### [`openAIReasoningTextChunks`](https://reference.langchain.com/javascript/langchain-core/testing/openAIReasoningTextChunks) {#member-openAIReasoningTextChunks-8}

构造包含推理和正文的 OpenAI 流式输出块。

### [`openAITextOnlyChunks`](https://reference.langchain.com/javascript/langchain-core/testing/openAITextOnlyChunks) {#member-openAITextOnlyChunks-9}

构造只含文本的 OpenAI 流式输出块。

### [`openAITextOnlyChunksWithUsage`](https://reference.langchain.com/javascript/langchain-core/testing/openAITextOnlyChunksWithUsage) {#member-openAITextOnlyChunksWithUsage-10}

构造含文本及使用量信息的 OpenAI 流式输出块。

### [`openAIToolCallChunks`](https://reference.langchain.com/javascript/langchain-core/testing/openAIToolCallChunks) {#member-openAIToolCallChunks-11}

构造包含工具调用的 OpenAI 流式输出块。

### [`sseResponseFromOpenAIChunks`](https://reference.langchain.com/javascript/langchain-core/testing/sseResponseFromOpenAIChunks) {#member-sseResponseFromOpenAIChunks-12}

将 OpenAI 输出块包装为用于测试的服务端发送事件（SSE）响应。

## 类 {#classes}

### [`FakeBuiltModel`](https://reference.langchain.com/javascript/langchain-core/testing/FakeBuiltModel) {#member-FakeBuiltModel-0}

由 `fakeModel()` 创建的测试用假聊天模型。用 `.respond()` 或 `.respondWithTools()` 添加预设响应后，可把此实例传给任何期望聊天模型的位置。每次 `invoke()` 都按先进先出的顺序取一条响应；用完后再次调用会抛出错误。

## 接口 {#interfaces}

### [`LangChainMatchers`](https://reference.langchain.com/javascript/langchain-core/testing/LangChainMatchers) {#member-LangChainMatchers-0}

用于 `BaseChatModel.streamEvents()` 返回值的自定义断言。它们通过 `ChatModelStream` 上对应的 Promise 属性按需读取流。

### [`StreamMatchers`](https://reference.langchain.com/javascript/langchain-core/testing/StreamMatchers) {#member-StreamMatchers-1}

用于 `BaseChatModel.streamEvents()` 返回值的自定义断言。它们通过 `ChatModelStream` 上对应的 Promise 属性按需读取流。

## 类型别名 {#type-aliases}

### [`StreamOutputExpectation`](https://reference.langchain.com/javascript/langchain-core/testing/StreamOutputExpectation) {#member-StreamOutputExpectation-0}

对流式模型输出的预期。

### [`StreamToolCallExpectation`](https://reference.langchain.com/javascript/langchain-core/testing/StreamToolCallExpectation) {#member-StreamToolCallExpectation-1}

对流式工具调用的预期。

### [`StreamUsageExpectation`](https://reference.langchain.com/javascript/langchain-core/testing/StreamUsageExpectation) {#member-StreamUsageExpectation-2}

对流式词元使用量的预期。

## 变量 {#variables}

### `langchainMatchers` {#member-langchainMatchers-0}

将所有匹配器打包，便于用 `expect.extend()` 注册。

### `streamMatchers` {#member-streamMatchers-1}

可用 `expect.extend()` 注册的流式断言。

### `toBeAIMessage` {#member-toBeAIMessage-2}

断言值为 AI 消息。

### `toBeHumanMessage` {#member-toBeHumanMessage-3}

断言值为人类消息。

### `toBeSystemMessage` {#member-toBeSystemMessage-4}

断言值为系统消息。

### `toBeToolMessage` {#member-toBeToolMessage-5}

断言值为工具消息。
