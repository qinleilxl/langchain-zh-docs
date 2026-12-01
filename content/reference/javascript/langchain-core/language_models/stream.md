---
title: language_models/stream
kind: module
source: https://reference.langchain.com/javascript/langchain-core/language_models/stream
descriptionZh: "聊天模型流式响应的类型化流，可按原始事件、文本、推理、工具或用量消费。"
status: translated
qualifiedName: "@langchain/core/language_models/stream"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/stream.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

原始事件可从 `ChatModelStream` 异步迭代，直接等待它则可取得最终 `AIMessage`。若只需要某一路信息，可使用各个专用流，而无需自行筛选底层事件。

## 导入 {#signature}

```typescript
import { ChatModelStream, TextContentStream } from "@langchain/core/language_models/stream";
```

## 类 {#classes}

### [`ChatModelStream`](https://reference.langchain.com/javascript/langchain-core/language_models/stream/ChatModelStream) {#member-ChatModelStream-0}

聊天模型流的主对象，实现 `AsyncIterable<ChatModelStreamEvent>` 与 `PromiseLike<AIMessage>`。

### [`ReasoningContentStream`](https://reference.langchain.com/javascript/langchain-core/language_models/stream/ReasoningContentStream) {#member-ReasoningContentStream-1}

类型化推理内容流，接口与文本流相同，处理的是推理内容块。

### [`TextContentStream`](https://reference.langchain.com/javascript/langchain-core/language_models/stream/TextContentStream) {#member-TextContentStream-2}

异步迭代给出文本增量，`await` 给出最后拼接的完整文本，`.full` 在每次增量后给出当时的累计文本。

### [`ToolCallsStream`](https://reference.langchain.com/javascript/langchain-core/language_models/stream/ToolCallsStream) {#member-ToolCallsStream-3}

异步迭代给出逐个完成的 `ToolCall`，`await` 给出完整数组，`.full` 在每次新调用后给出累计数组。

### [`UsageMetadataStream`](https://reference.langchain.com/javascript/langchain-core/language_models/stream/UsageMetadataStream) {#member-UsageMetadataStream-4}

用于消费用量元数据的类型化流。
