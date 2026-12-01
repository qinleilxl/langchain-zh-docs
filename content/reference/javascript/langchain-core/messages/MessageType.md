---
title: MessageType
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/MessageType
descriptionZh: 表示消息的类型或角色，支持标准角色和自定义字符串。
status: translated
qualifiedName: "@langchain/core/messages/MessageType"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L20
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# MessageType

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

表示消息的类型或角色，支持标准角色和自定义字符串。

标准角色为 `"ai"`、`"human"`、`"tool"` 和 `"system"`。类型还允许非空值的自定义字符串；不同消息转换函数对自定义角色的支持范围可能不同。

## 签名 {#signature}

```typescript
export type MessageType =
  | "ai"
  | "human"
  | "tool"
  | "system"
  | (string & NonNullable<unknown>);
```

## 示例 {#examples}

```typescript
// Standard message types
const messageType1: MessageType = "ai";
const messageType2: MessageType = "human";

// Custom message type
const messageType3: MessageType = "custom_type";
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L20)
