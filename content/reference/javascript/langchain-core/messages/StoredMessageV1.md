---
title: StoredMessageV1
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/StoredMessageV1
descriptionZh: 表示兼容旧版存储使用的平铺消息结构。
status: translated
qualifiedName: "@langchain/core/messages/StoredMessageV1"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L46
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# StoredMessageV1

> `@langchain/core/messages` 接口。自 v1.4 起提供。

表示兼容旧版存储使用的平铺消息结构。

该结构直接保存 `type`、`role` 和 `text`。[`mapStoredMessagesToChatMessages`](https://reference.langchain.com/javascript/langchain-core/messages/mapStoredMessagesToChatMessages) 支持此格式以及把消息字段放在 `data` 内的 [`StoredMessage`](https://reference.langchain.com/javascript/langchain-core/messages/StoredMessage)。此处的 V1 指存储结构，不是 `MessageOutputVersion` 的 `"v1"`。

## 签名 {#signature}

```typescript
export interface StoredMessageV1 {
  type: string;
  role: string | undefined;
  text: string;
}
```

## 属性 {#properties}

### `role` {#member-role-0}

类型：`string | undefined`。消息的角色，可以为 `undefined`。

### `text` {#member-text-1}

类型：`string`。必填。已存储的消息文本。

### `type` {#member-type-2}

类型：`string`。必填。用于识别消息类型的字符串。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L46)
