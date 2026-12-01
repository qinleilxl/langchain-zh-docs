---
title: StoredGeneration
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/StoredGeneration
descriptionZh: 表示保存下来的生成结果，可附带对应消息。
status: translated
qualifiedName: "@langchain/core/messages/StoredGeneration"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L41
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# StoredGeneration

> `@langchain/core/messages` 接口。自 v1.4 起提供。

表示保存下来的生成结果，可附带对应消息。

文本保存在 `text`；如果生成内容来自聊天消息，还可以保存序列化后的 [`StoredMessage`](https://reference.langchain.com/javascript/langchain-core/messages/StoredMessage)。

## 签名 {#signature}

```typescript
export interface StoredGeneration {
  text: string;
  message?: StoredMessage;
}
```

## 属性 {#properties}

### `message` {#member-message-0}

类型：`StoredMessage`。可选。与生成结果关联的消息。

### `text` {#member-text-1}

类型：`string`。必填。存储的生成文本。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L41)
