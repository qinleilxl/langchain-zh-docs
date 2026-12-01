---
title: InputTokenDetails
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/InputTokenDetails
descriptionZh: 按模态和缓存情况细分输入 token 数量。
status: translated
qualifiedName: "@langchain/core/messages/InputTokenDetails"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/metadata.ts#L76
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# InputTokenDetails

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

按模态和缓存情况细分输入 token 数量。

在 [`ModalitiesTokenDetails`](https://reference.langchain.com/javascript/langchain-core/messages/ModalitiesTokenDetails) 的模态计数之外，还可记录以下两类缓存计数。所有字段均为可选，明细之和无需等于输入 token 总数。

## 签名 {#signature}

```typescript
export type InputTokenDetails = ModalitiesTokenDetails & {
  cache_read?: number;
  cache_creation?: number;
};
```

## 属性 {#properties}

### `cache_read` {#field-cache_read}

类型：`number`。可选。命中缓存的输入 token 数。更确切地说，模型会读取此前为这些 token 缓存的模型状态。

### `cache_creation` {#field-cache_creation}

类型：`number`。可选。未命中缓存、因此用于创建缓存的输入 token 数。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/metadata.ts#L76)
