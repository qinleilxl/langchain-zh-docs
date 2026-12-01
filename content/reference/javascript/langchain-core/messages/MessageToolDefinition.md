---
title: MessageToolDefinition
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/MessageToolDefinition
descriptionZh: 声明可用于消息中的一项工具所接受的输入和产生的输出。
status: translated
qualifiedName: "@langchain/core/messages/MessageToolDefinition"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L71
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# MessageToolDefinition

> `@langchain/core/messages` 接口。自 v1.4 起提供。

声明可用于消息中的一项工具所接受的输入和产生的输出。

在 [`MessageToolSet`](https://reference.langchain.com/javascript/langchain-core/messages/MessageToolSet) 中以工具名引用此定义。`TInput` 和 `TOutput` 默认为 `unknown`，可分别收窄。

## 签名 {#signature}

```typescript
export interface MessageToolDefinition<TInput = unknown, TOutput = unknown> {
  input: TInput;
  output: TOutput;
}
```

## 属性 {#properties}

### `input` {#member-input-0}

类型：`TInput`。必填。工具输入的类型，例如一组参数。

### `output` {#member-output-1}

类型：`TOutput`。必填。工具执行结果的类型。

## 示例 {#examples}

```typescript
// Tool that takes a string input and returns a number
interface StringToNumberTool extends MessageToolDefinition<string, number> {
  input: string;
  output: number;
}
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L71)
