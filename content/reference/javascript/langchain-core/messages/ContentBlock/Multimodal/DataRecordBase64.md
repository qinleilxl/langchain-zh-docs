---
title: DataRecordBase64
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecordBase64
descriptionZh: 以内嵌的 Base64 字符串或二进制数组表示多模态数据。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Multimodal/DataRecordBase64"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L39
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# DataRecordBase64

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

以内嵌的 Base64 字符串或二进制数组表示多模态数据。

属于 [`ContentBlock.Multimodal.DataRecord`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecord) 的内嵌数据分支。设置 `data` 后，不要提供 `fileId` 或 `url`。

## 签名 {#signature}

```typescript
type DataRecordBase64 = BaseDataRecord & {
  fileId?: never;
  url?: never;
  mimeType: string;
  data: string | Uint8Array;
};
```

## 属性 {#properties}

### `data` {#field-data}

类型：`string | Uint8Array`。必填。Base64 编码的字符串或二进制数据。

### `mimeType` {#field-mimeType}

类型：`string`。必填。这些数据的 MIME 类型。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L39)
