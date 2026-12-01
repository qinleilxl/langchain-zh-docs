---
title: Standard
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Standard
descriptionZh: 汇集五种标准的多模态内容块。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Multimodal/Standard"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L117
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Standard

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

汇集五种标准的多模态内容块。

包括 [`ContentBlock.Multimodal.Image`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Image)、[`ContentBlock.Multimodal.Video`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Video)、[`ContentBlock.Multimodal.Audio`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Audio)、[`ContentBlock.Multimodal.PlainText`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/PlainText) 和 [`ContentBlock.Multimodal.File`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/File)。各分支使用独立的 `type` 标记，可以据此确定具体形态。

## 签名 {#signature}

```typescript
export type Standard = Image | Video | Audio | PlainText | File;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L117)
