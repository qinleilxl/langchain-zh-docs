---
title: mime_type
kind: property
source: https://reference.langchain.com/javascript/langchain-core/messages/Data/BaseDataContentBlock/mime_type
descriptionZh: "旧版数据内容块的可选 MIME 类型。"
status: translated
qualifiedName: "@langchain/core/messages/Data/BaseDataContentBlock/mime_type"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L48
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# mime_type

> [`Data.BaseDataContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/Data/BaseDataContentBlock) 的属性。

旧版数据内容块的可选 MIME 类型。

例如图片可使用 `"image/jpeg"`。字段未设置时，接口本身不会指定默认 MIME 类型。

## 签名 {#signature}

```typescript
mime_type?: string;
```

所属的旧版 `Data.BaseDataContentBlock` 已弃用。新代码请使用 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L48)
