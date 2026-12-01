---
title: mapStoredMessagesToChatMessages
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/mapStoredMessagesToChatMessages
descriptionZh: 将一组存储记录还原成聊天消息。
status: translated
qualifiedName: "@langchain/core/messages/mapStoredMessagesToChatMessages"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L505
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# mapStoredMessagesToChatMessages

> `@langchain/core/messages` 函数。自 v1.4 起提供。

依次对每条存储记录调用 [`mapStoredMessageToChatMessage`](https://reference.langchain.com/javascript/langchain-core/messages/mapStoredMessageToChatMessage)。该函数会先将识别到的 V1 旧格式转换成 `StoredMessage`，再按每条记录的类型创建对应的 `BaseMessage` 子类实例。

## 签名 {#signature}

```typescript
mapStoredMessagesToChatMessages(
  messages: StoredMessage[]
): BaseMessage<MessageStructure<MessageToolSet>, MessageType>[]
```

## 参数 {#parameters}

### `messages` {#messages}

类型：[`StoredMessage`](https://reference.langchain.com/javascript/langchain-core/messages/StoredMessage)[]。必填。按聊天顺序排列的消息记录。

## 返回值 {#returns}

`BaseMessage[]`。顺序与输入一致，可重新用于聊天。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L505)
