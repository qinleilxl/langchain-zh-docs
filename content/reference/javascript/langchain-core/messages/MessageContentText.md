---
title: MessageContentText
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/MessageContentText
descriptionZh: 表示旧式纯文本消息块。
status: translated
qualifiedName: "@langchain/core/messages/MessageContentText"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L13
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# MessageContentText

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

表示旧式纯文本消息块。

此类型是 [`MessageContentComplex`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContentComplex) 的一个分支，通过固定的 `type` 与旧式图像地址等内容区分。

## 签名 {#signature}

```typescript
export type MessageContentText = {
  type: "text";
  text: string;
};
```

## 属性 {#properties}

### `text` {#member-text-0}

类型：`string`。必填。这个内容块携带的文本。

### `type` {#member-type-1}

类型：`"text"`。必填。文本内容块的类型标记。

## 弃用说明 {#deprecated}

旧版数据内容块已弃用，请改用 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L13)
