---
title: convertToChunk
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/convertToChunk
descriptionZh: 将完整消息转换成对应类型的消息片段。
status: translated
qualifiedName: "@langchain/core/messages/convertToChunk"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L523
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# convertToChunk

> `@langchain/core/messages` 函数。自 v1.4 起提供。

将用户、AI、系统、函数或通用聊天消息转换成相应的消息片段类型。对于 AI 消息，会将已有的 `tool_calls` 映射为 `tool_call_chunks`：参数 `args` 被转成 JSON 字符串，`type` 为 `"tool_call_chunk"`，`index` 为 `undefined`。

## 签名 {#signature}

```typescript
convertToChunk(
  message: BaseMessage
): AIMessageChunk<MessageStructure<MessageToolSet>> | ChatMessageChunk<MessageStructure<MessageToolSet>> | FunctionMessageChunk<MessageStructure<MessageToolSet>> | HumanMessageChunk<MessageStructure<MessageToolSet>> | SystemMessageChunk<MessageStructure<MessageToolSet>>
```

## 参数 {#parameters}

### `message` {#message}

类型：[`BaseMessage`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage)。必填。要转换的消息。

## 返回值 {#returns}

返回 `AIMessageChunk`、`ChatMessageChunk`、`FunctionMessageChunk`、`HumanMessageChunk` 或 `SystemMessageChunk`，具体由输入消息的类型决定。

## 错误 {#throws}

遇到无法转换的消息类型时抛出错误。此函数不转换 `ToolMessage` 或 `RemoveMessage`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L523)
