---
title: isToolMessage
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/tool/isToolMessage
descriptionZh: 判断输入是否为工具消息。
status: translated
qualifiedName: "@langchain/core/messages/tool/isToolMessage"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L372
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# isToolMessage

这是 `@langchain/core/messages/tool` 中的导出，也可从 [`isToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/isToolMessage) 所在的 `@langchain/core/messages` 入口导入。

用于缩小 TypeScript 类型的类型守卫。先确认 `x` 是具有 `getType()` 方法的非空对象，再判断该方法是否返回 `"tool"`。

> **弃用说明：** 此函数已弃用。请改用 [`ToolMessage.isInstance()`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage#member-isInstance-6)。

## 签名 {#signature}

```typescript
isToolMessage(x: unknown): x is ToolMessage<MessageStructure<MessageToolSet>>
```

## 参数 {#parameters}

### `x` {#x}

类型：`unknown`。必填。要检查的值。

## 返回值 {#returns}

`x is ToolMessage<MessageStructure<MessageToolSet>>`。条件成立时返回 `true`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L372)
