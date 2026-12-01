---
title: response_metadata
kind: property
source: https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/response_metadata
descriptionZh: "与消息相关的响应元数据，例如响应头、对数概率、token 用量或模型名称。没有收到元数据时，基础消息使用空对象。"
status: translated
qualifiedName: "@langchain/core/messages/BaseMessageChunk/response_metadata"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L249
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# response_metadata

> `@langchain/core/messages` 中 [`BaseMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk) 的属性。

与消息相关的响应元数据，例如响应头、对数概率、token 用量或模型名称。没有收到元数据时，基础消息使用空对象。

## 签名 {#signature}

```typescript
response_metadata: NonNullable<BaseMessageFields<TStructure, TRole>["response_metadata"]>
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L249)
