---
title: DataContentBlock
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/Data/DataContentBlock
descriptionZh: 汇集兼容用的四种旧版数据块格式。
status: translated
qualifiedName: "@langchain/core/messages/Data/DataContentBlock"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L96
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# DataContentBlock

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

汇集兼容用的四种旧版数据块格式。

包括 URL、内嵌 Base64、纯文本和文件 ID 四种来源。旧格式使用 `source_type` 区分来源，使用 `type` 标记数据类别。

## 签名 {#signature}

```typescript
export type DataContentBlock =
  | URLContentBlock
  | Base64ContentBlock
  | PlainTextContentBlock
  | IDContentBlock;
```

## 弃用说明 {#deprecated}

此类型已弃用，请改用 [`ContentBlock.Multimodal.Standard`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Standard)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L96)
