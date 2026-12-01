---
title: MessageTypeOrClass
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/MessageTypeOrClass
descriptionZh: 表示可供消息筛选使用的角色字符串、消息类或消息分块类。
status: translated
qualifiedName: "@langchain/core/messages/MessageTypeOrClass"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L39
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# MessageTypeOrClass

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

表示可供消息筛选使用的角色字符串、消息类或消息分块类。

该联合类型包括 [`MessageType`](https://reference.langchain.com/javascript/langchain-core/messages/MessageType)、[`MessageUnion`](https://reference.langchain.com/javascript/langchain-core/messages/MessageUnion) 和 [`MessageChunkUnion`](https://reference.langchain.com/javascript/langchain-core/messages/MessageChunkUnion)。类分支接受 `AIMessage` 这类构造函数，不接受 `new AIMessage(...)` 这样的实例。[`filterMessages`](https://reference.langchain.com/javascript/langchain-core/messages/filterMessages) 可用它指定要选中或排除的消息类型。

## 签名 {#signature}

```typescript
export type MessageTypeOrClass = MessageType | MessageUnion | MessageChunkUnion;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L39)
