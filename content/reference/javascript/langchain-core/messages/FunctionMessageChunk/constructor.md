---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessageChunk/constructor
descriptionZh: "沿用 BaseMessageChunk 的构造参数，将内容或字段对象作为函数消息分块。"
status: translated
qualifiedName: "@langchain/core/messages/FunctionMessageChunk/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L276
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> `@langchain/core/messages` 中 [`FunctionMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessageChunk) 的构造函数。

沿用 `BaseMessageChunk` 的构造参数，将内容或字段对象作为函数消息分块。

## 签名 {#signature}

```typescript
constructor(
  arg:
    | $InferMessageContent<TStructure, "function">
    | BaseMessageFields<TStructure, "function">
)
```

## 参数 {#parameters}

### `arg` {#arg}

类型：`$InferMessageContent<TStructure, "function"> | BaseMessageFields<TStructure, "function">`。必填。消息内容或包含消息字段的对象。

## 返回值 {#returns}

`FunctionMessageChunk<TStructure>`。构造一个函数消息分块实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L276)
