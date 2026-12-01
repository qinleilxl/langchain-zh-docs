---
title: MessageChunkUnion
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/MessageChunkUnion
descriptionZh: 汇集常见消息分块类的构造函数类型。
status: translated
qualifiedName: "@langchain/core/messages/MessageChunkUnion"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L31
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# MessageChunkUnion

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

汇集常见消息分块类的构造函数类型。

此类型供接受分块构造函数的 API 使用，例如按类型筛选消息。[`RemoveMessage`](https://reference.langchain.com/javascript/langchain-core/messages/RemoveMessage) 没有对应的分块类，因此联合类型直接包含它的构造函数。

## 签名 {#signature}

```typescript
export type MessageChunkUnion =
  | typeof HumanMessageChunk
  | typeof AIMessageChunk
  | typeof SystemMessageChunk
  | typeof FunctionMessageChunk
  | typeof ToolMessageChunk
  | typeof ChatMessageChunk
  | typeof RemoveMessage;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L31)
