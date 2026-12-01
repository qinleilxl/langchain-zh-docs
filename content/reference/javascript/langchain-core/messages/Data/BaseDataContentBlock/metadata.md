---
title: metadata
kind: property
source: https://reference.langchain.com/javascript/langchain-core/messages/Data/BaseDataContentBlock/metadata
descriptionZh: "旧版数据内容块的可选元数据。"
status: translated
qualifiedName: "@langchain/core/messages/Data/BaseDataContentBlock/metadata"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L49
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# metadata

> [`Data.BaseDataContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/Data/BaseDataContentBlock) 的属性。

旧版数据内容块的可选元数据。

字段是以字符串为键的对象，各值的类型为 `unknown`。读取具体值前，请先缩小其类型。

## 签名 {#signature}

```typescript
metadata?: Record<string, unknown>;
```

所属的旧版 `Data.BaseDataContentBlock` 已弃用。新代码请使用 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L49)
