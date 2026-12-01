---
title: ProviderFormatTypes
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/ProviderFormatTypes
descriptionZh: 按内容类别记录模型提供商的专有内容块类型。
status: translated
qualifiedName: "@langchain/core/messages/ProviderFormatTypes"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L393
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# ProviderFormatTypes

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

按内容类别记录模型提供商的专有内容块类型。

可用此类型为 [`StandardContentBlockConverter`](https://reference.langchain.com/javascript/langchain-core/messages/StandardContentBlockConverter) 指定支持的内容类别，例如图片或音频。各泛型参数默认为 `unknown`；为适配器扩充类型映射时，已有实现可以继续使用原先支持的类别。

## 签名 {#signature}

```typescript
export type ProviderFormatTypes<
  TextFormat = unknown,
  ImageFormat = unknown,
  AudioFormat = unknown,
  FileFormat = unknown,
  VideoFormat = unknown,
> = {
  text: TextFormat;
  image: ImageFormat;
  audio: AudioFormat;
  file: FileFormat;
  video: VideoFormat;
};
```

## 属性 {#properties}

### `audio` {#member-audio-0}

类型：`AudioFormat`。必填。音频内容块在提供商 API 中的类型。

### `file` {#member-file-1}

类型：`FileFormat`。必填。文件内容块在提供商 API 中的类型。

### `image` {#member-image-2}

类型：`ImageFormat`。必填。图像内容块在提供商 API 中的类型。

### `text` {#member-text-3}

类型：`TextFormat`。必填。文本内容块在提供商 API 中的类型。

### `video` {#member-video-4}

类型：`VideoFormat`。必填。视频内容块在提供商 API 中的类型。

## 弃用说明 {#deprecated}

旧版数据内容块已弃用，请改用 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L393)
