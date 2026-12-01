---
title: StandardFileBlock
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/Data/StandardFileBlock
descriptionZh: 表示旧版标准文件数据块。
status: translated
qualifiedName: "@langchain/core/messages/Data/StandardFileBlock"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L130
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# StandardFileBlock

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

表示旧版标准文件数据块。

可通过 URL、Base64、文件 ID 或直接提供纯文本文件内容。

## 签名 {#signature}

```typescript
export type StandardFileBlock = (
  | URLContentBlock
  | Base64ContentBlock
  | IDContentBlock
  | PlainTextContentBlock
) & {
  type: "file";
};
```

## 弃用说明 {#deprecated}

此类型已弃用，请改用 [`ContentBlock.Multimodal.Standard`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Standard)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L130)
