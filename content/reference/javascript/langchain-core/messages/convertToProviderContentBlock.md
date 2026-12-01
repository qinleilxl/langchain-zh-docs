---
title: convertToProviderContentBlock
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/convertToProviderContentBlock
descriptionZh: 将旧版标准数据内容块转换成模型提供方的格式。
status: translated
qualifiedName: "@langchain/core/messages/convertToProviderContentBlock"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L466
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# convertToProviderContentBlock

根据内容块的 `type`，调用转换器中相应的文本、图片、音频或文件转换方法。若要自定义某一类内容块的转换，请实现转换器上的相应方法，而不是替换此分派函数。

> **弃用说明：** 此函数已弃用。新代码请使用 [`ContentBlock/Multimodal/Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data) 表示多模态数据，避免依赖旧版数据内容块格式。

## 签名 {#signature}

```typescript
convertToProviderContentBlock<
  Formats extends Partial<ProviderFormatTypes<unknown, unknown, unknown, unknown, unknown>>
>(block: DataContentBlock, converter: StandardContentBlockConverter<Formats>): Formats[keyof Formats]
```

## 参数 {#parameters}

### `block` {#block}

类型：`Data.DataContentBlock`。必填。需要转换的旧版标准数据内容块。

### `converter` {#converter}

类型：`StandardContentBlockConverter<Formats>`。必填。实现提供方格式转换的转换器。

## 返回值 {#returns}

`Formats[keyof Formats]`。具体类型取决于内容块和转换器。

## 错误 {#throws}

遇到不支持的内容块类型，或转换器没有实现该类型需要的方法时，抛出错误。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L466)
