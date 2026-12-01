---
title: StoredMessage
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/StoredMessage
descriptionZh: 表示可存储的序列化消息，由类型和数据对象组成。
status: translated
qualifiedName: "@langchain/core/messages/StoredMessage"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L36
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# StoredMessage

> `@langchain/core/messages` 接口。自 v1.4 起提供。

表示可存储的序列化消息，由类型和数据对象组成。

与旧式 [`StoredMessageV1`](https://reference.langchain.com/javascript/langchain-core/messages/StoredMessageV1) 的平铺结构不同，此格式把消息字段放在 `data` 中。可用 [`mapStoredMessageToChatMessage`](https://reference.langchain.com/javascript/langchain-core/messages/mapStoredMessageToChatMessage) 还原消息实例。

## 签名 {#signature}

```typescript
export interface StoredMessage {
  type: string;
  data: StoredMessageData;
}
```

## 属性 {#properties}

### `data` {#member-data-0}

类型：`StoredMessageData`。必填。序列化后的 [`StoredMessageData`](https://reference.langchain.com/javascript/langchain-core/messages/StoredMessageData)。

### `type` {#member-type-1}

类型：`string`。必填。用于识别消息类型的字符串。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L36)
