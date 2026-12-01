---
title: MessageFieldWithRole
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/MessageFieldWithRole
descriptionZh: 表示包含角色和内容的普通消息对象，同时允许附加其他字段。
status: translated
qualifiedName: "@langchain/core/messages/MessageFieldWithRole"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L735
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# MessageFieldWithRole

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

表示包含角色和内容的普通消息对象，同时允许附加其他字段。

`role` 取 [`MessageType`](https://reference.langchain.com/javascript/langchain-core/messages/MessageType)，`content` 取 [`MessageContent`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContent)，`name` 可省略。该对象可以作为 [`BaseMessageLike`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageLike) 参数传给 [`coerceMessageLikeToMessage`](https://reference.langchain.com/javascript/langchain-core/messages/coerceMessageLikeToMessage)。

## 签名 {#signature}

```typescript
export type MessageFieldWithRole = {
  role: MessageType;
  content: MessageContent;
  name?: string;
} & Record<string, unknown>;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L735)
