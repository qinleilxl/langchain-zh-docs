---
title: MessageUnion
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/MessageUnion
descriptionZh: 汇集常见完整消息类的构造函数类型。
status: translated
qualifiedName: "@langchain/core/messages/MessageUnion"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L23
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# MessageUnion

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

汇集常见完整消息类的构造函数类型。

该联合类型表示构造函数，例如 `HumanMessage` 和 `AIMessage`，而不是消息实例。若要包括分块构造函数，可使用 [`MessageChunkUnion`](https://reference.langchain.com/javascript/langchain-core/messages/MessageChunkUnion)；若还要允许角色字符串，可使用 [`MessageTypeOrClass`](https://reference.langchain.com/javascript/langchain-core/messages/MessageTypeOrClass)。

## 签名 {#signature}

```typescript
export type MessageUnion =
  | typeof HumanMessage
  | typeof AIMessage
  | typeof SystemMessage
  | typeof ChatMessage
  | typeof FunctionMessage
  | typeof ToolMessage
  | typeof RemoveMessage;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L23)
