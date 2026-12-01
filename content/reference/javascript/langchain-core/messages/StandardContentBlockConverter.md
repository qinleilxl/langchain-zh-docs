---
title: StandardContentBlockConverter
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/StandardContentBlockConverter
descriptionZh: 为聊天模型提供商的集成代码定义标准内容块转换接口。
status: translated
qualifiedName: "@langchain/core/messages/StandardContentBlockConverter"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L416
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# StandardContentBlockConverter

> `@langchain/core/messages` 接口。自 v1.4 起提供。

为聊天模型提供商的集成代码定义标准内容块转换接口。

此接口用于在标准数据内容块与提供商专有格式之间转换。通常通过 [`convertToProviderContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/convertToProviderContentBlock) 等转换函数间接使用，不直接调用接口。

## 签名 {#signature}

```typescript
export interface StandardContentBlockConverter<
  Formats extends Partial<ProviderFormatTypes>,
> {
  providerName: string;
  fromStandardImageBlock?(block: Data.StandardImageBlock): Formats["image"];
  fromStandardAudioBlock?(block: Data.StandardAudioBlock): Formats["audio"];
  fromStandardFileBlock?(block: Data.StandardFileBlock): Formats["file"];
  fromStandardTextBlock?(block: Data.StandardTextBlock): Formats["text"];
}
```

## 属性 {#properties}

### `providerName` {#member-providerName-0}

类型：`string`。必填。转换器所支持的专有内容块对应的提供商名称。

## 方法 {#methods}

### `fromStandardAudioBlock()` {#member-fromStandardAudioBlock-0}

可选。接收 `Data.StandardAudioBlock` 类型的 `block`，将标准音频块转换为该提供商的专有格式，返回 `Formats["audio"]`。

### `fromStandardFileBlock()` {#member-fromStandardFileBlock-1}

可选。接收 `Data.StandardFileBlock` 类型的 `block`，将标准文件块转换为该提供商的专有格式，返回 `Formats["file"]`。

### `fromStandardImageBlock()` {#member-fromStandardImageBlock-2}

可选。接收 `Data.StandardImageBlock` 类型的 `block`，将标准图像块转换为该提供商的专有格式，返回 `Formats["image"]`。

### `fromStandardTextBlock()` {#member-fromStandardTextBlock-3}

可选。接收 `Data.StandardTextBlock` 类型的 `block`，将标准文本块转换为该提供商的专有格式，返回 `Formats["text"]`。

## 弃用说明 {#deprecated}

旧版数据内容块已弃用，请改用 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L416)
