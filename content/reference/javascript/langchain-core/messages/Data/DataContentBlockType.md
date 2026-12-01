---
title: DataContentBlockType
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/Data/DataContentBlockType
descriptionZh: 表示旧版数据块的类别。
status: translated
qualifiedName: "@langchain/core/messages/Data/DataContentBlockType"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L151
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# DataContentBlockType

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

表示旧版数据块的类别。

该类型从 [`Data.DataContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/Data/DataContentBlock) 的 `type` 字段提取，包括 `image`、`audio`、`file` 和 `text`。

## 签名 {#signature}

```typescript
export type DataContentBlockType = DataContentBlock["type"];
```

## 弃用说明 {#deprecated}

此类型已弃用，请改用 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L151)
