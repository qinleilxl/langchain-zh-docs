---
title: outputs
kind: module
source: https://reference.langchain.com/javascript/langchain-core/outputs
descriptionZh: "文本与聊天模型的生成结果、流式分块和运行信息类型。"
status: translated
qualifiedName: "@langchain/core/outputs"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/outputs.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

文本生成以 `Generation` 为基础，聊天生成还包含模型消息。流式响应可使用相应的 Chunk 类型来组合多次收到的文本与消息分块。

## 导入 {#signature}

```typescript
import { GenerationChunk, ChatGenerationChunk, type LLMResult } from "@langchain/core/outputs";
```

## 类 {#classes}

### [`ChatGenerationChunk`](https://reference.langchain.com/javascript/langchain-core/outputs/ChatGenerationChunk) {#member-ChatGenerationChunk-0}

聊天模型的单个生成分块，包含消息分块，可与同类分块合并。

### [`GenerationChunk`](https://reference.langchain.com/javascript/langchain-core/outputs/GenerationChunk) {#member-GenerationChunk-1}

用于流式输出的文本生成分块。

## 接口 {#interfaces}

### [`ChatGeneration`](https://reference.langchain.com/javascript/langchain-core/outputs/ChatGeneration) {#member-ChatGeneration-0}

聊天模型单次生成的结果，包括文本和消息。

### [`ChatResult`](https://reference.langchain.com/javascript/langchain-core/outputs/ChatResult) {#member-ChatResult-1}

一组聊天候选结果，以及可选的模型级输出信息。

### [`Generation`](https://reference.langchain.com/javascript/langchain-core/outputs/Generation) {#member-Generation-2}

单条生成结果，包含生成文本及可选的相关信息。

## 类型别名 {#type-aliases}

### [`ChatGenerationChunkFields`](https://reference.langchain.com/javascript/langchain-core/outputs/ChatGenerationChunkFields) {#member-ChatGenerationChunkFields-0}

创建聊天生成分块所需字段。

### [`GenerationChunkFields`](https://reference.langchain.com/javascript/langchain-core/outputs/GenerationChunkFields) {#member-GenerationChunkFields-1}

创建基础生成分块所需字段。

### [`LLMResult`](https://reference.langchain.com/javascript/langchain-core/outputs/LLMResult) {#member-LLMResult-2}

保存语言模型返回的候选生成、模型级额外输出及运行信息。

## 变量 {#variables}

### `RUN_KEY` {#member-RUN_KEY-0}

生成结果上的运行信息字段键。
