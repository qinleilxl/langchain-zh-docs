---
title: Text
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Text
descriptionZh: 表示一条消息中的普通文本内容块。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Text"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/index.ts#L75
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Text

> `@langchain/core/messages` 接口。自 v1.4 起提供。

表示一条消息中的普通文本内容块。

通常承载消息正文，例如语言模型的答案或用户输入。流式响应可用 `index` 标识同一块；内容块也可附带引用等注释。

## 签名 {#signature}

```typescript
export interface Text extends ContentBlock {
  readonly type: "text";
  text: string;
  index?: string | number;
  annotations?: Array<Citation | BaseContentBlock>;
}
```

## 属性 {#properties}

### `annotations` {#member-annotations-0}

类型：`Array<Citation | BaseContentBlock>`。可选。[`ContentBlock.Citation`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Citation) 和其他文本注释。

### `id` {#member-id-1}

类型：`string`。可选。内容块标识符，可由提供商指定，也可由 LangChain 在创建时生成。

### `index` {#member-index-2}

类型：`string | number`。可选。块在汇总响应中的索引，供流式输出时拼接分块使用。

### `text` {#member-text-3}

类型：`string`。必填。此块的正文。

### `type` {#member-type-4}

类型：`"text"`。必填，只读。此内容块的类型标记。

## 相关指南 {#related-docs}

- [RedisVectorStore 集成](https://docs.langchain.com/oss/javascript/integrations/vectorstores/redis)

## 继承的属性 {#inherited-properties}

### `id` {#inherited-ContentBlock-id-0}

此字段来自 `ContentBlock`。参见本页的 [`id`](#member-id-1)。

### `type` {#inherited-ContentBlock-type-1}

此字段来自 `ContentBlock`。参见本页的 [`type`](#member-type-4)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/index.ts#L75)
