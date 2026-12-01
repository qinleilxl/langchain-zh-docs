---
title: isFunctionMessage
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/isFunctionMessage
descriptionZh: 判断输入是否为函数消息。
status: translated
qualifiedName: "@langchain/core/messages/isFunctionMessage"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/function.ts#L87
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# isFunctionMessage

用于缩小 TypeScript 类型的类型守卫。调用 `x._getType()`，判断返回的消息类型是否为 `"function"`。

## 签名 {#signature}

```typescript
isFunctionMessage(x: BaseMessage): x is FunctionMessage<MessageStructure<MessageToolSet>>
```

## 参数 {#parameters}

### `x` {#x}

类型：`BaseMessage`。必填。要检查的消息。

## 返回值 {#returns}

`x is FunctionMessage<MessageStructure<MessageToolSet>>`。条件成立时返回 `true`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/function.ts#L87)
