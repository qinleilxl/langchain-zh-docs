---
title: Refusal
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Refusal
descriptionZh: 表示模型提供商明确报告的拒绝响应。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Refusal"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/index.ts#L123
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Refusal

> `@langchain/core/messages` 接口。自 v1.4 起提供。

表示模型提供商明确报告的拒绝响应。

内容安全等原因导致的拒绝也可能伴随成功的 API 响应。这个专用块让调用方能区分明确拒绝、空响应和无法解析的响应；它不会检测普通文本中的拒绝措辞。

## 签名 {#signature}

```typescript
export interface Refusal extends ContentBlock {
  readonly type: "refusal";
  refusal: string;
  extras?: Record<string, unknown>;
}
```

## 属性 {#properties}

### `extras` {#member-extras-0}

类型：`Record<string, unknown>`。可选。提供商专有的附加数据，例如 Anthropic 的拒绝类别 `category`。

### `id` {#member-id-1}

类型：`string`。可选。内容块标识符，可由提供商指定，也可由 LangChain 在创建时生成。

### `refusal` {#member-refusal-2}

类型：`string`。必填。拒绝说明；提供商未发回说明时为空字符串。

### `type` {#member-type-3}

类型：`"refusal"`。必填，只读。此内容块的类型标记。

## 继承的属性 {#inherited-properties}

### `id` {#inherited-ContentBlock-id-0}

此字段来自 `ContentBlock`。参见本页的 [`id`](#member-id-1)。

### `type` {#inherited-ContentBlock-type-1}

此字段来自 `ContentBlock`。参见本页的 [`type`](#member-type-3)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/index.ts#L123)
