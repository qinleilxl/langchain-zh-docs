---
title: id
kind: property
source: https://reference.langchain.com/javascript/langchain-core/messages/Data/BaseDataContentBlock/id
descriptionZh: "旧版数据内容块沿用的可选内容块标识符。"
status: translated
qualifiedName: "@langchain/core/messages/Data/BaseDataContentBlock/id"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/base.ts#L11
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# id

> [`Data.BaseDataContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/Data/BaseDataContentBlock) 的属性。

旧版数据内容块沿用的可选内容块标识符。

可由模型提供商生成，也可由 LangChain 在创建内容块时生成。LangChain 生成的值是以 `lc-` 开头的 UUID。

## 签名 {#signature}

```typescript
id?: string;
```

所属的旧版 `Data.BaseDataContentBlock` 已弃用。新代码请使用 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/base.ts#L11)
