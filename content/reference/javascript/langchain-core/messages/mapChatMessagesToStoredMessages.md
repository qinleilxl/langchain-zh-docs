---
title: mapChatMessagesToStoredMessages
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/mapChatMessagesToStoredMessages
descriptionZh: 将一组聊天消息转换成可存储的记录。
status: translated
qualifiedName: "@langchain/core/messages/mapChatMessagesToStoredMessages"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L517
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# mapChatMessagesToStoredMessages

> `@langchain/core/messages` 函数。自 v1.4 起提供。

对消息数组中的每个 `BaseMessage` 调用 `toDict()`，生成适合存储的 `StoredMessage`。函数只转换数据，不执行写入。

## 签名 {#signature}

```typescript
mapChatMessagesToStoredMessages(
  messages: BaseMessage<MessageStructure<MessageToolSet>, MessageType>[]
): StoredMessage[]
```

## 参数 {#parameters}

### `messages` {#messages}

类型：[`BaseMessage`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage)[]。必填。要转换的聊天消息。

## 返回值 {#returns}

[`StoredMessage`](https://reference.langchain.com/javascript/langchain-core/messages/StoredMessage)[]。每条记录包含消息的 `type` 和序列化字段 `data`，记录顺序与输入一致。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L517)
