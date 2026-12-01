---
title: DataRecord
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecord
descriptionZh: 表示多模态块可用的三种互斥数据来源。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Multimodal/DataRecord"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L53
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# DataRecord

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

表示多模态块可用的三种互斥数据来源。

通过 [`ContentBlock.Multimodal.DataRecordFileId`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecordFileId) 引用提供商文件，或通过 [`ContentBlock.Multimodal.DataRecordUrl`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecordUrl) 引用文件 URL，也可用 [`ContentBlock.Multimodal.DataRecordBase64`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecordBase64) 内嵌数据。只为选中的来源填写其对应字段。

## 签名 {#signature}

```typescript
type DataRecord = DataRecordFileId | DataRecordUrl | DataRecordBase64;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L53)
