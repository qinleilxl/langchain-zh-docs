---
title: fromStandardAudioBlock
kind: method
source: https://reference.langchain.com/javascript/langchain-core/messages/StandardContentBlockConverter/fromStandardAudioBlock
descriptionZh: 将标准音频块转换为模型提供商的专有音频块。
status: translated
qualifiedName: "@langchain/core/messages/StandardContentBlockConverter/fromStandardAudioBlock"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L437
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# fromStandardAudioBlock

> `@langchain/core/messages` 方法。自 v1.4 起提供。

将标准音频块转换为模型提供商的专有音频块。

[`StandardContentBlockConverter`](https://reference.langchain.com/javascript/langchain-core/messages/StandardContentBlockConverter) 上的可选方法。只有转换器实现了此方法，才支持相应的音频块；通常由 [`convertToProviderContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/convertToProviderContentBlock) 根据输入块类型分派。

## 签名 {#signature}

```typescript
fromStandardAudioBlock?(block: Data.StandardAudioBlock): Formats["audio"];
```

## 参数 {#parameters}

### `block` {#block}

必填。要转换的标准音频块，类型为 [`Data.StandardAudioBlock`](https://reference.langchain.com/javascript/langchain-core/messages/Data/StandardAudioBlock)。

## 返回值 {#returns}

返回 `Formats["audio"]`，即模型提供商的专有音频块。

## 弃用说明 {#deprecated}

所属的转换器接口已弃用。新集成请使用 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L437)
