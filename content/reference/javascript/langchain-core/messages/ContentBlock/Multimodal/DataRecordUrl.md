---
title: DataRecordUrl
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecordUrl
descriptionZh: 通过 URL 引用多模态文件。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Multimodal/DataRecordUrl"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L31
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# DataRecordUrl

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

通过 URL 引用多模态文件。

属于 [`ContentBlock.Multimodal.DataRecord`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecord) 的 URL 分支。不能同时给出 `fileId` 或 `data`。

## 签名 {#signature}

```typescript
type DataRecordUrl = BaseDataRecord & {
  fileId?: never;
  url: string;
  data?: never;
};
```

## 属性 {#properties}

### `url` {#field-url}

类型：`string`。必填。文件 URL。

### `mimeType` {#field-mimeType}

类型：`string | undefined`。可选。文件的 MIME 类型，例如 `image/png` 或 `application/pdf`。Base64 数据分支要求提供此字段。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L31)
