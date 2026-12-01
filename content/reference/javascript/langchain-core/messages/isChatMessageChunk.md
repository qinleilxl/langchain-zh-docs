---
title: isChatMessageChunk
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/isChatMessageChunk
descriptionZh: 判断输入是否为通用聊天消息片段。
status: translated
qualifiedName: "@langchain/core/messages/isChatMessageChunk"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/chat.ts#L152
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# isChatMessageChunk

用于缩小 TypeScript 类型的类型守卫。调用 `x._getType()`，判断返回的消息类型是否为 `"generic"`。

> **弃用说明：** 此函数已弃用。请改用 [`ChatMessageChunk.isInstance()`](https://reference.langchain.com/javascript/langchain-core/messages/ChatMessageChunk#member-isInstance-7)。

## 签名 {#signature}

```typescript
isChatMessageChunk(x: BaseMessageChunk): x is ChatMessageChunk<MessageStructure<MessageToolSet>>
```

## 参数 {#parameters}

### `x` {#x}

类型：`BaseMessageChunk`。必填。要检查的消息片段。

## 返回值 {#returns}

`x is ChatMessageChunk<MessageStructure<MessageToolSet>>`。条件成立时返回 `true`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/chat.ts#L152)
