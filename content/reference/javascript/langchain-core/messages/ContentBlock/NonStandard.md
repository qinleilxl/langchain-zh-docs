---
title: NonStandard
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/NonStandard
descriptionZh: 封装模型提供商的非标准内容块。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/NonStandard"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/index.ts#L145
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# NonStandard

> `@langchain/core/messages` 接口。自 v1.4 起提供。

封装模型提供商的非标准内容块。

当某段响应不符合 LangChain 标准格式时，可在 `value` 中保留其数据。如果数据中含有推理或工具调用，适配器应将它们解析成标准的 [`ContentBlock.Reasoning`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Reasoning) 或工具调用块。

## 签名 {#signature}

```typescript
export interface NonStandard<
  TValue extends Record<string, any> = Record<string, any>,
> extends ContentBlock {
  type: "non_standard";
  value: TValue;
}
```

## 属性 {#properties}

### `id` {#member-id-0}

类型：`string`。可选。内容块标识符，可由提供商指定，也可由 LangChain 在创建时生成。

### `type` {#member-type-1}

类型：`"non_standard"`。必填。标识提供商专有的内容块。

### `value` {#member-value-2}

类型：`TValue`。必填。提供商专有的数据对象。

## 继承的属性 {#inherited-properties}

### `id` {#inherited-ContentBlock-id-0}

此字段来自 `ContentBlock`。参见本页的 [`id`](#member-id-0)。

### `type` {#inherited-ContentBlock-type-1}

此字段来自 `ContentBlock`。参见本页的 [`type`](#member-type-1)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/index.ts#L145)
