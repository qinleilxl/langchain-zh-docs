---
title: Reasoning
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Reasoning
descriptionZh: 表示语言模型输出的推理内容。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Reasoning"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/index.ts#L97
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Reasoning

> `@langchain/core/messages` 接口。自 v1.4 起提供。

表示语言模型输出的推理内容。

该块可保存推理摘要或原始推理文本；某些适配器会从模型响应的 `<think>` 标签解析这些内容。普通的答案文本使用 [`ContentBlock.Text`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Text)。

## 签名 {#signature}

```typescript
export interface Reasoning extends ContentBlock {
  readonly type: "reasoning";
  reasoning: string;
  index?: string | number;
}
```

## 属性 {#properties}

### `id` {#member-id-0}

类型：`string`。可选。内容块标识符，可由提供商指定，也可由 LangChain 在创建时生成。

### `index` {#member-index-1}

类型：`string | number`。可选。块在汇总响应中的索引，供流式输出时拼接分块使用。

### `reasoning` {#member-reasoning-2}

类型：`string`。必填。模型返回的推理摘要或推理原文。

### `type` {#member-type-3}

类型：`"reasoning"`。必填，只读。此内容块的类型标记。

## 继承的属性 {#inherited-properties}

### `id` {#inherited-ContentBlock-id-0}

此字段来自 `ContentBlock`。参见本页的 [`id`](#member-id-0)。

### `type` {#inherited-ContentBlock-type-1}

此字段来自 `ContentBlock`。参见本页的 [`type`](#member-type-3)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/index.ts#L97)
