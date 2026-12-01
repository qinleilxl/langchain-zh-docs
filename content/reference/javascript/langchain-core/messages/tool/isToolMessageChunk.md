---
title: isToolMessageChunk
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/tool/isToolMessageChunk
descriptionZh: 判断输入是否为工具消息片段。
status: translated
qualifiedName: "@langchain/core/messages/tool/isToolMessageChunk"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L385
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# isToolMessageChunk

这是 `@langchain/core/messages/tool` 中的导出，也可从 [`isToolMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/isToolMessageChunk) 所在的 `@langchain/core/messages` 入口导入。

用于缩小 TypeScript 类型的类型守卫。调用 `x._getType()`，判断返回的消息类型是否为 `"tool"`。

> **弃用说明：** 此函数已弃用。请改用 [`ToolMessageChunk.isInstance()`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessageChunk#member-isInstance-7)。

## 签名 {#signature}

```typescript
isToolMessageChunk(x: BaseMessageChunk): x is ToolMessageChunk<MessageStructure<MessageToolSet>>
```

## 参数 {#parameters}

### `x` {#x}

类型：`BaseMessageChunk`。必填。要检查的消息片段。

## 返回值 {#returns}

`x is ToolMessageChunk<MessageStructure<MessageToolSet>>`。条件成立时返回 `true`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L385)
