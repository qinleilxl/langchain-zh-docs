---
title: isBaseMessageChunk
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/isBaseMessageChunk
descriptionZh: 检查输入是否为基础消息片段。
status: translated
qualifiedName: "@langchain/core/messages/isBaseMessageChunk"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L779
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# isBaseMessageChunk

这是 `BaseMessageChunk.isInstance()` 的兼容包装。它先检查该值是否符合基础消息的结构和标记，再检查其原型链中是否包含 `BaseMessageChunk.prototype`。

> **弃用说明：** 此函数已弃用。请改用 [`BaseMessageChunk.isInstance()`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk#member-isInstance-7)。

## 签名 {#signature}

```typescript
export function isBaseMessageChunk(
  messageLike?: unknown
): messageLike is BaseMessageChunk;
```

## 参数 {#parameters}

### `messageLike` {#messageLike}

类型：`unknown`。可选。要检查的值。

## 返回值 {#returns}

`messageLike is BaseMessageChunk`。两项检查都通过时返回 `true`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L779)
