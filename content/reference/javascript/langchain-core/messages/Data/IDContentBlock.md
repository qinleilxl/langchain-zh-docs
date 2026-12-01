---
title: IDContentBlock
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/Data/IDContentBlock
descriptionZh: 通过提供商分配的 ID 引用旧版外部数据。
status: translated
qualifiedName: "@langchain/core/messages/Data/IDContentBlock"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L86
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# IDContentBlock

> `@langchain/core/messages` 接口。自 v1.4 起提供。

通过提供商分配的 ID 引用旧版外部数据。

使用文件 ID 可引用已通过提供商上传的图像、音频或文件。

## 签名 {#signature}

```typescript
export interface IDContentBlock extends BaseDataContentBlock {
  type: "image" | "audio" | "file";
  source_type: "id";
  id: string;
}
```

## 属性 {#properties}

### `id` {#member-id-0}

类型：`string`。必填。要引用的数据文件 ID。

### `type` {#member-type-4}

类型：`"image" | "audio" | "file"`。必填。此旧版块承载的数据类别。

### `metadata` {#member-metadata-1}

类型：`Record<string, unknown>`。可选。数据块附带的自定义元数据。

### `mime_type` {#member-mime_type-2}

类型：`string`。可选。数据的 MIME 类型。注意旧版这里使用蛇形命名 `mime_type`。

### `source_type` {#member-source_type-3}

类型：`"id"`。必填。用于区分旧版数据来源的固定值。

## 继承的属性 {#inherited-properties}

### `id` {#inherited-BaseDataContentBlock-id-0}

此字段来自 `BaseDataContentBlock`。参见本页的 [`id`](#member-id-0)。

### `metadata` {#inherited-BaseDataContentBlock-metadata-1}

此字段来自 `BaseDataContentBlock`。参见本页的 [`metadata`](#member-metadata-1)。

### `mime_type` {#inherited-BaseDataContentBlock-mime_type-2}

此字段来自 `BaseDataContentBlock`。参见本页的 [`mime_type`](#member-mime_type-2)。

### `type` {#inherited-BaseDataContentBlock-type-3}

此字段来自 `BaseDataContentBlock`。参见本页的 [`type`](#member-type-4)。

## 弃用说明 {#deprecated}

此类型已弃用，请改用 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L86)
