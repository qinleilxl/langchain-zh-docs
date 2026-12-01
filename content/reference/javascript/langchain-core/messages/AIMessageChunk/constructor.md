---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk/constructor
descriptionZh: "可传入分块内容，或传入带工具调用分块等字段的对象。有工具调用分块时，工具调用会在首次读取时解析。"
status: translated
qualifiedName: "@langchain/core/messages/AIMessageChunk/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/ai.ts#L312
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> `@langchain/core/messages` 中 [`AIMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk) 的构造函数。

可传入分块内容，或传入带工具调用分块等字段的对象。有工具调用分块时，工具调用会在首次读取时解析。

## 签名 {#signature}

```typescript
constructor(
  fields:
    | $InferMessageContent<TStructure, "ai">
    | AIMessageChunkFields<TStructure>
)
```

## 参数 {#parameters}

### `fields` {#fields}

类型：`AIMessageChunkFields<TStructure> | $InferMessageContent<TStructure, "ai">`。必填。消息内容或填写消息各字段的对象。

## 返回值 {#returns}

`AIMessageChunk<TStructure>`。构造一个模型消息分块实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/ai.ts#L312)
