---
title: BaseDataContentBlock
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/Data/BaseDataContentBlock
descriptionZh: 定义旧版数据块共享的 MIME 类型和自定义元数据。
status: translated
qualifiedName: "@langchain/core/messages/Data/BaseDataContentBlock"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L47
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# BaseDataContentBlock

> `@langchain/core/messages` 接口。自 v1.4 起提供。

定义旧版数据块共享的 MIME 类型和自定义元数据。

旧版块继承基本标识和类型字段，再加上可选的 `mime_type` 与 `metadata`。

## 签名 {#signature}

```typescript
export interface BaseDataContentBlock extends BaseContentBlock {
  mime_type?: string;
  metadata?: Record<string, unknown>;
}
```

## 属性 {#properties}

### `id` {#member-id-0}

类型：`string`。可选。内容块标识符，可由提供商指定，也可由 LangChain 在创建时生成。

### `type` {#member-type-3}

类型：`string`。必填，只读。字符串标记，用于区分不同内容块。

### `metadata` {#member-metadata-1}

类型：`Record<string, unknown>`。可选。数据块附带的自定义元数据。

### `mime_type` {#member-mime_type-2}

类型：`string`。可选。数据的 MIME 类型。注意旧版这里使用蛇形命名 `mime_type`。

## 弃用说明 {#deprecated}

此类型已弃用，请改用 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L47)
