---
title: getType
kind: method
source: https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessageChunk/getType
descriptionZh: "返回消息的类型，即它在对话中承担的角色。"
status: translated
qualifiedName: "@langchain/core/messages/FunctionMessageChunk/getType"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L272
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# getType

> `@langchain/core/messages` 中 [`FunctionMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessageChunk) 的方法。

返回消息的类型，即它在对话中承担的角色。

**已弃用。** 请直接访问 `type` 属性来读取消息角色。

## 签名 {#signature}

```typescript
getType(): MessageType
```

## 返回值 {#returns}

`MessageType`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L272)
