---
title: Base64ContentBlock
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/Data/Base64ContentBlock
descriptionZh: 以内嵌 Base64 字符串保存旧版图像、音频或文件数据。
status: translated
qualifiedName: "@langchain/core/messages/Data/Base64ContentBlock"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L66
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Base64ContentBlock

> `@langchain/core/messages` 接口。自 v1.4 起提供。

以内嵌 Base64 字符串保存旧版图像、音频或文件数据。

适用于把文件内容直接放入旧版数据块。

## 签名 {#signature}

```typescript
export interface Base64ContentBlock extends BaseDataContentBlock {
  type: "image" | "audio" | "file";
  source_type: "base64";
  data: string;
}
```

## 属性 {#properties}

### `id` {#member-id-1}

类型：`string`。可选。内容块标识符，可由提供商指定，也可由 LangChain 在创建时生成。

### `type` {#member-type-5}

类型：`"image" | "audio" | "file"`。必填。此旧版块承载的数据类别。

### `metadata` {#member-metadata-2}

类型：`Record<string, unknown>`。可选。数据块附带的自定义元数据。

### `mime_type` {#member-mime_type-3}

类型：`string`。可选。数据的 MIME 类型。注意旧版这里使用蛇形命名 `mime_type`。

### `source_type` {#member-source_type-4}

类型：`"base64"`。必填。用于区分旧版数据来源的固定值。

### `data` {#member-data-0}

类型：`string`。必填。Base64 编码后的文件数据。

## 继承的属性 {#inherited-properties}

### `id` {#inherited-BaseDataContentBlock-id-0}

此字段来自 `BaseDataContentBlock`。参见本页的 [`id`](#member-id-1)。

### `metadata` {#inherited-BaseDataContentBlock-metadata-1}

此字段来自 `BaseDataContentBlock`。参见本页的 [`metadata`](#member-metadata-2)。

### `mime_type` {#inherited-BaseDataContentBlock-mime_type-2}

此字段来自 `BaseDataContentBlock`。参见本页的 [`mime_type`](#member-mime_type-3)。

### `type` {#inherited-BaseDataContentBlock-type-3}

此字段来自 `BaseDataContentBlock`。参见本页的 [`type`](#member-type-5)。

## 弃用说明 {#deprecated}

此类型已弃用，请改用 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L66)
