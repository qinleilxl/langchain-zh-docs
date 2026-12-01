---
title: Data
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data
descriptionZh: 定义标准多模态数据块的共同字段和数据来源。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Multimodal/Data"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L56
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Data

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

定义标准多模态数据块的共同字段和数据来源。

每个块按 [`ContentBlock.Multimodal.DataRecord`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecord) 选择文件 ID、URL 或 Base64／二进制数据之一。内容块的 `id` 与作为数据来源的 `fileId` 分别标识块本身和文件。

## 签名 {#signature}

```typescript
export type Data<TMetadata = Record<string, unknown>> = BaseContentBlock &
  DataRecord & {
    mimeType?: string;
    metadata?: TMetadata;
    id?: string;
  };
```

## 属性 {#properties}

### `mimeType` {#field-mimeType}

类型：`string | undefined`。可选。文件的 MIME 类型，例如 `image/png` 或 `application/pdf`。Base64 数据分支要求提供此字段。

### `metadata` {#field-metadata}

类型：`TMetadata`。可选。文件元数据，默认类型为 `Record<string, unknown>`。

### `id` {#field-id}

类型：`string`。可选。图像、视频、音频、文件或纯文本块的标识符，由提供商或 LangChain 生成。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L56)
