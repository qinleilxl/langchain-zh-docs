---
title: Data
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Data
descriptionZh: 提供旧版数据内容块类型的兼容入口。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Data"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L39
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Data

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

提供旧版数据内容块类型的兼容入口。

这个兼容命名空间沿用 [`Data`](https://reference.langchain.com/javascript/langchain-core/messages/Data) 的数据块定义，供旧集成引用。其同名类型别名为 `never`，不表示可以作为消息内容使用的值。新集成请使用 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)。

## 签名 {#signature}

```typescript
export type Data = never;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L39)
