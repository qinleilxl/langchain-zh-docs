---
title: OutputTokenDetails
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/OutputTokenDetails
descriptionZh: 按模态细分输出 token 数量，并可记录推理 token 数。
status: translated
qualifiedName: "@langchain/core/messages/OutputTokenDetails"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/metadata.ts#L114
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# OutputTokenDetails

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

按模态细分输出 token 数量，并可记录推理 token 数。

在 [`ModalitiesTokenDetails`](https://reference.langchain.com/javascript/langchain-core/messages/ModalitiesTokenDetails) 的模态计数之外，还可记录推理 token。所有字段均可省略，明细之和无需等于输出 token 总数。

## 签名 {#signature}

```typescript
export type OutputTokenDetails = ModalitiesTokenDetails & {
  reasoning?: number;
};
```

## 属性 {#properties}

### `reasoning` {#field-reasoning}

类型：`number`。可选。模型在推理过程中生成、但未作为模型输出返回的 token 数。例如 OpenAI o1 系列可报告此项。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/metadata.ts#L114)
