---
title: MessageContentComplex
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/MessageContentComplex
descriptionZh: 表示旧式消息内容块，包括文本、图像地址和提供商自定义对象。
status: translated
qualifiedName: "@langchain/core/messages/MessageContentComplex"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L31
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# MessageContentComplex

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

表示旧式消息内容块，包括文本、图像地址和提供商自定义对象。

此兼容类型允许 [`MessageContentText`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContentText)、[`MessageContentImageUrl`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContentImageUrl)，也允许带自定义 `type` 或不带 `type` 的任意对象。

## 签名 {#signature}

```typescript
export type MessageContentComplex =
  | MessageContentText
  | MessageContentImageUrl
  | (Record<string, any> & { type?: "text" | "image_url" | string })
  | (Record<string, any> & { type?: never });
```

## 弃用说明 {#deprecated}

此类型已弃用，请改用 [`ContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L31)
