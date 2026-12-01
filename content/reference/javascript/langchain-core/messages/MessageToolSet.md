---
title: MessageToolSet
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/MessageToolSet
descriptionZh: 将可在消息中使用的工具名称映射到各自的类型定义。
status: translated
qualifiedName: "@langchain/core/messages/MessageToolSet"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L94
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# MessageToolSet

> `@langchain/core/messages` 接口。自 v1.4 起提供。

将可在消息中使用的工具名称映射到各自的类型定义。

索引签名的键是工具名称，值为 [`MessageToolDefinition`](https://reference.langchain.com/javascript/langchain-core/messages/MessageToolDefinition)。在 [`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure) 的 `tools` 中提供这个映射后，可以根据工具名推导参数和输出类型。

## 签名 {#signature}

```typescript
export interface MessageToolSet {
  [key: string]: MessageToolDefinition;
}
```

## 示例 {#examples}

```typescript
interface MyToolSet extends MessageToolSet {
  calculator: MessageToolDefinition<
    { operation: string; numbers: number[] },
    number
  >;
  translator: MessageToolDefinition<
    { text: string; targetLanguage: string },
    string
  >;
}
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L94)
