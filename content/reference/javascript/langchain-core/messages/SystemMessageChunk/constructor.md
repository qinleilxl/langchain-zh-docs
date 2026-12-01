---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/messages/SystemMessageChunk/constructor
descriptionZh: "可传入系统分块的内容，或传入带有系统消息字段的对象。"
status: translated
qualifiedName: "@langchain/core/messages/SystemMessageChunk/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/system.ts#L92
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> `@langchain/core/messages` 中 [`SystemMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/SystemMessageChunk) 的构造函数。

可传入系统分块的内容，或传入带有系统消息字段的对象。

## 签名 {#signature}

```typescript
constructor(
  fields:
    | $InferMessageContent<TStructure, "system">
    | SystemMessageFields<TStructure>
)
```

## 参数 {#parameters}

### `fields` {#fields}

类型：`$InferMessageContent<TStructure, "system"> | SystemMessageFields<TStructure>`。必填。消息内容或填写消息各字段的对象。

## 返回值 {#returns}

`SystemMessageChunk<TStructure>`。构造一个系统消息分块实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/system.ts#L92)
