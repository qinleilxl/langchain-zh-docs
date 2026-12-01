---
title: language_models/openai_completions_stream
kind: module
source: https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream
descriptionZh: "将 OpenAI Chat Completions 形状的流式数据转为标准聊天模型事件。"
status: translated
qualifiedName: "@langchain/core/language_models/openai_completions_stream"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/openai_completions_stream.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

此模块把与 OpenAI Chat Completions 同形的分块转换成 `ChatModelStreamEvent`。`@langchain/openai` 及 Groq、Mistral、OpenRouter、IBM watsonx 等兼容提供商可以使用它，无需额外依赖 `@langchain/openai`。

## 导入 {#signature}

```typescript
import { convertOpenAICompletionsStream, type OpenAICompletionsStreamChunk } from "@langchain/core/language_models/openai_completions_stream";
```

## 函数 {#functions}

### [`convertOpenAICompletionsStream`](https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream/convertOpenAICompletionsStream) {#member-convertOpenAICompletionsStream-0}

把 OpenAI Chat Completions 形状的异步分块转为带类型化增量的 LangChain 聊天模型事件。

## 接口 {#interfaces}

### [`ConvertOpenAICompletionsStreamOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream/ConvertOpenAICompletionsStreamOptions) {#member-ConvertOpenAICompletionsStreamOptions-0}

转换配置，可选择是否传输用量，标注透传事件的提供商（默认 `"openai"`），并在转换前映射每个分块。

### [`OpenAICompletionsDelta`](https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream/OpenAICompletionsDelta) {#member-OpenAICompletionsDelta-1}

单个候选响应的增量，例如文本、推理、工具调用和音频。

### [`OpenAICompletionsStreamChoice`](https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream/OpenAICompletionsStreamChoice) {#member-OpenAICompletionsStreamChoice-2}

流中的候选响应，包括索引、完成原因、增量和可选的对数概率信息。

### [`OpenAICompletionsStreamChunk`](https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream/OpenAICompletionsStreamChunk) {#member-OpenAICompletionsStreamChunk-3}

OpenAI 兼容的分块，包括模型元数据、候选响应和用量信息。

### [`OpenAICompletionsToolCallDelta`](https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream/OpenAICompletionsToolCallDelta) {#member-OpenAICompletionsToolCallDelta-4}

工具调用增量，可携带索引、调用 ID、函数名和参数文本片段。

### [`OpenAICompletionsUsage`](https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream/OpenAICompletionsUsage) {#member-OpenAICompletionsUsage-5}

输入、输出及总 token 用量，并可带缓存、音频和推理等细项。

## 类型别名 {#type-aliases}

### [`OpenAICompletionsFinishReason`](https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream/OpenAICompletionsFinishReason) {#member-OpenAICompletionsFinishReason-0}

OpenAI 兼容服务商返回的完成原因字面量或 `null`。
