---
title: DataRecordFileId
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecordFileId
descriptionZh: 通过文件 ID 引用模型提供商保存的多模态数据。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Multimodal/DataRecordFileId"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L23
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# DataRecordFileId

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

通过文件 ID 引用模型提供商保存的多模态数据。

属于 [`ContentBlock.Multimodal.DataRecord`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecord) 的文件引用分支。不能同时给出 `url` 或内嵌的 `data`。

## 签名 {#signature}

```typescript
type DataRecordFileId = BaseDataRecord & {
  fileId: string;
  url?: never;
  data?: never;
};
```

## 属性 {#properties}

### `fileId` {#field-fileId}

类型：`string`。必填。由提供商文件 API 等来源返回的文件 ID。

### `mimeType` {#field-mimeType}

类型：`string | undefined`。可选。文件的 MIME 类型，例如 `image/png` 或 `application/pdf`。Base64 数据分支要求提供此字段。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L23)
