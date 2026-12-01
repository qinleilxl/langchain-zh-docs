---
title: Data
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/Data
descriptionZh: 提供旧版多模态数据块定义的兼容类型命名空间。
status: translated
qualifiedName: "@langchain/core/messages/Data"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L39
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Data

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

提供旧版多模态数据块定义的兼容类型命名空间。

此命名空间包含早期按 `source_type` 区分来源的数据块。其同名类型别名为 `never`，不能当作内容块值。新集成请使用 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)。

## 签名 {#signature}

```typescript
export type Data = never;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L39)
