---
title: ModalitiesTokenDetails
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/ModalitiesTokenDetails
descriptionZh: 按文本、图像、音频、视频和文档等模态记录 token 数量。
status: translated
qualifiedName: "@langchain/core/messages/ModalitiesTokenDetails"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/metadata.ts#L19
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# ModalitiesTokenDetails

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

按文本、图像、音频、视频和文档等模态记录 token 数量。

[`InputTokenDetails`](https://reference.langchain.com/javascript/langchain-core/messages/InputTokenDetails) 和 [`OutputTokenDetails`](https://reference.langchain.com/javascript/langchain-core/messages/OutputTokenDetails) 都基于此类型。无须报告所有模态；缺少字段不表示该模态的计数为零。

## 签名 {#signature}

```typescript
export type ModalitiesTokenDetails = {
  text?: number;
  image?: number;
  audio?: number;
  video?: number;
  document?: number;
};
```

## 属性 {#properties}

### `audio` {#member-audio-0}

类型：`number`。可选。音频 token 数。

### `document` {#member-document-1}

类型：`number`。可选。文档 token 数，例如 PDF 文件所用的 token。

### `image` {#member-image-2}

类型：`number`。可选。图像 token 数，不包括视频。

### `text` {#member-text-3}

类型：`number`。可选。文本 token 数；有些模型会单独报告。

### `video` {#member-video-4}

类型：`number`。可选。视频 token 数。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/metadata.ts#L19)
