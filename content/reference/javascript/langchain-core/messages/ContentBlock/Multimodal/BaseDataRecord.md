---
title: BaseDataRecord
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/BaseDataRecord
descriptionZh: 定义多模态数据记录通用的 MIME 类型字段。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Multimodal/BaseDataRecord"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L15
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# BaseDataRecord

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

定义多模态数据记录通用的 MIME 类型字段。

由 [`ContentBlock.Multimodal.DataRecordFileId`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecordFileId)、[`ContentBlock.Multimodal.DataRecordUrl`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecordUrl) 和 [`ContentBlock.Multimodal.DataRecordBase64`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecordBase64) 等存储形式共享。

## 签名 {#signature}

```typescript
type BaseDataRecord = {
  mimeType?: string | undefined;
};
```

## 属性 {#properties}

### `mimeType` {#member-mimeType-0}

类型：`string | undefined`。可选。文件的 MIME 类型，例如 `image/png` 或 `application/pdf`。Base64 数据分支要求提供此字段。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L15)
