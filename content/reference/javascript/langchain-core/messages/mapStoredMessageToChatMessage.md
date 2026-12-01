---
title: mapStoredMessageToChatMessage
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/mapStoredMessageToChatMessage
descriptionZh: 根据存储记录的类型重建一条聊天消息。
status: translated
qualifiedName: "@langchain/core/messages/mapStoredMessageToChatMessage"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L467
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# mapStoredMessageToChatMessage

> `@langchain/core/messages` 函数。自 v1.4 起提供。

根据存储记录的 `type`，使用其中的 `data` 创建对应的消息实例。实现也会尝试识别没有 `data` 的 V1 旧格式，将其中的 `text` 和 `role` 转入当前格式后再处理。

## 签名 {#signature}

```typescript
mapStoredMessageToChatMessage(
  message: StoredMessage
): HumanMessage<MessageStructure<MessageToolSet>> | AIMessage<MessageStructure<MessageToolSet>> | SystemMessage<MessageStructure<MessageToolSet>> | FunctionMessage<MessageStructure<MessageToolSet>> | ToolMessage<MessageStructure<MessageToolSet>> | ChatMessage<MessageStructure<MessageToolSet>>
```

## 参数 {#parameters}

### `message` {#message}

类型：[`StoredMessage`](https://reference.langchain.com/javascript/langchain-core/messages/StoredMessage)。必填。一条待还原的存储记录。

## 返回值 {#returns}

根据类型返回 `HumanMessage`、`AIMessage`、`SystemMessage`、`FunctionMessage`、`ToolMessage` 或 `ChatMessage`。

## 错误 {#throws}

遇到不支持的消息类型时抛出错误。`function` 记录缺少 `name`、`tool` 记录缺少 `tool_call_id`、`generic` 记录缺少 `role` 时也会报错。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L467)
