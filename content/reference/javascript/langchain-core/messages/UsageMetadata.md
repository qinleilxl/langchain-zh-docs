---
title: UsageMetadata
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/UsageMetadata
descriptionZh: 记录消息的 token 用量，包括输入、输出和总量，也可包含用量明细。
status: translated
qualifiedName: "@langchain/core/messages/UsageMetadata"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/metadata.ts#L140
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# UsageMetadata

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

记录消息的 token 用量，包括输入、输出和总量，也可包含用量明细。

这些数据通常来自模型响应，可通过 [`AIMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageFields) 的 `usage_metadata` 字段读取。输入和输出明细可以省略部分类别，不要求各项之和等于相应总数。

## 签名 {#signature}

```typescript
export type UsageMetadata = {
  input_tokens: number;
  output_tokens: number;
  total_tokens: number;
  input_token_details?: InputTokenDetails;
  output_token_details?: OutputTokenDetails;
};
```

## 属性 {#properties}

### `input_token_details` {#member-input_token_details-0}

类型：`InputTokenDetails`。可选。输入 token 的明细。参见 [`InputTokenDetails`](https://reference.langchain.com/javascript/langchain-core/messages/InputTokenDetails)。

### `input_tokens` {#member-input_tokens-1}

类型：`number`。输入（提示）token 数，为各类输入 token 的总量。

### `output_token_details` {#member-output_token_details-2}

类型：`OutputTokenDetails`。可选。输出 token 的明细。参见 [`OutputTokenDetails`](https://reference.langchain.com/javascript/langchain-core/messages/OutputTokenDetails)。

### `output_tokens` {#member-output_tokens-3}

类型：`number`。输出（生成结果）token 数，为各类输出 token 的总量。

### `total_tokens` {#member-total_tokens-4}

类型：`number`。总 token 数，等于 `input_tokens` 与 `output_tokens` 之和。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/metadata.ts#L140)
