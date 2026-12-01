---
title: PlainTextContentBlock
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/Data/PlainTextContentBlock
descriptionZh: 以内嵌的纯文本表示旧版文件或文本数据。
status: translated
qualifiedName: "@langchain/core/messages/Data/PlainTextContentBlock"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L76
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# PlainTextContentBlock

> `@langchain/core/messages` 接口。自 v1.4 起提供。

以内嵌的纯文本表示旧版文件或文本数据。

该格式直接在 `text` 中携带正文。

## 签名 {#signature}

```typescript
export interface PlainTextContentBlock extends BaseDataContentBlock {
  type: "file" | "text";
  source_type: "text";
  text: string;
}
```

## 属性 {#properties}

### `id` {#member-id-0}

类型：`string`。可选。内容块标识符，可由提供商指定，也可由 LangChain 在创建时生成。

### `type` {#member-type-5}

类型：`"file" | "text"`。必填。此旧版块承载的数据类别。

### `metadata` {#member-metadata-1}

类型：`Record<string, unknown>`。可选。数据块附带的自定义元数据。

### `mime_type` {#member-mime_type-2}

类型：`string`。可选。数据的 MIME 类型。注意旧版这里使用蛇形命名 `mime_type`。

### `source_type` {#member-source_type-3}

类型：`"text"`。必填。用于区分旧版数据来源的固定值。

### `text` {#member-text-4}

类型：`string`。必填。此块的纯文本内容。

## 继承的属性 {#inherited-properties}

### `id` {#inherited-BaseDataContentBlock-id-0}

此字段来自 `BaseDataContentBlock`。参见本页的 [`id`](#member-id-0)。

### `metadata` {#inherited-BaseDataContentBlock-metadata-1}

此字段来自 `BaseDataContentBlock`。参见本页的 [`metadata`](#member-metadata-1)。

### `mime_type` {#inherited-BaseDataContentBlock-mime_type-2}

此字段来自 `BaseDataContentBlock`。参见本页的 [`mime_type`](#member-mime_type-2)。

### `type` {#inherited-BaseDataContentBlock-type-3}

此字段来自 `BaseDataContentBlock`。参见本页的 [`type`](#member-type-5)。

## 弃用说明 {#deprecated}

此类型已弃用，请改用 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L76)
