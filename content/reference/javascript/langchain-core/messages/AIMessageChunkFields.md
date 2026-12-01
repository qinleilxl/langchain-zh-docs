---
title: AIMessageChunkFields
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunkFields
descriptionZh: 定义构造 AI 消息分块时可传入的字段。
status: translated
qualifiedName: "@langchain/core/messages/AIMessageChunkFields"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/ai.ts#L286
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# AIMessageChunkFields

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

定义构造 AI 消息分块时可传入的字段。

在 [`AIMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageFields) 的基础上添加 `tool_call_chunks`，用于接收流式返回、尚未拼接完成的工具调用信息。

## 签名 {#signature}

```typescript
export type AIMessageChunkFields<
  TStructure extends MessageStructure = MessageStructure,
> = AIMessageFields<TStructure> & {
  tool_call_chunks?: ToolCallChunk[];
};
```

## 属性 {#properties}

### `tool_call_chunks` {#field-tool_call_chunks}

类型：`ToolCallChunk[]`。可选。工具调用的分块，每块可以只含调用 ID、名称或参数的一部分。参见 [`ToolCallChunk`](https://reference.langchain.com/javascript/langchain-core/messages/ToolCallChunk)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/ai.ts#L286)
