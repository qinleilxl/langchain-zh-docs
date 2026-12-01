---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/messages/AIMessage/constructor
descriptionZh: "可传入消息内容，或传入包含消息内容、工具调用和 token 用量等字段的对象。"
status: translated
qualifiedName: "@langchain/core/messages/AIMessage/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/ai.ts#L68
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> `@langchain/core/messages` 中 [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage) 的构造函数。

可传入消息内容，或传入包含消息内容、工具调用和 token 用量等字段的对象。

## 签名 {#signature}

```typescript
constructor(
  fields: $InferMessageContent<TStructure, "ai"> | AIMessageFields<TStructure>
)
```

## 参数 {#parameters}

### `fields` {#fields}

类型：`$InferMessageContent<TStructure, "ai"> | AIMessageFields<TStructure>`。必填。消息内容或填写消息各字段的对象。

## 返回值 {#returns}

`AIMessage<TStructure>`。构造一个模型消息实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/ai.ts#L68)
