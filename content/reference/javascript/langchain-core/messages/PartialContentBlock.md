---
title: PartialContentBlock
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/PartialContentBlock
descriptionZh: 表示仍保留类型标记、其余字段可不完整的内容块。
status: translated
qualifiedName: "@langchain/core/messages/PartialContentBlock"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/index.ts#L15
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# PartialContentBlock

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

表示仍保留类型标记、其余字段可不完整的内容块。

泛型 `T` 默认为 [`ContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock)。类型签名保留只读的 `type` 判别字段，并与深层可选的块数据组合，可用于描述尚未汇总完成的内容。

## 签名 {#signature}

```typescript
export type PartialContentBlock<T extends ContentBlock = ContentBlock> = {
  readonly type: T["type"];
} & DeepPartial<Exclude<T, "type">>;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/index.ts#L15)
