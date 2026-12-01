---
title: convertToOpenAIImageBlock
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/convertToOpenAIImageBlock
descriptionZh: 将旧版图片内容块转换成 OpenAI 的图片 URL 格式。
status: translated
qualifiedName: "@langchain/core/messages/convertToOpenAIImageBlock"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L232
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# convertToOpenAIImageBlock

把旧版 URL 或 Base64 内容块转换为 OpenAI 输入所用的 `image_url` 对象。URL 来源直接使用原地址；Base64 来源会把 `mime_type` 和原数据组装为 `data:` URL。

> **弃用说明：** 此函数已弃用。新代码请使用 [`ContentBlock/Multimodal/Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data) 表示多模态数据，避免依赖旧版数据内容块格式。

## 签名 {#signature}

```typescript
convertToOpenAIImageBlock(
  content_block: Data.URLContentBlock | Data.Base64ContentBlock
): {
  type: string;
  image_url: { url: string };
}
```

## 参数 {#parameters}

### `content_block` {#content_block}

类型：`Data.URLContentBlock | Data.Base64ContentBlock`。必填。要转换的旧版内容块。

## 返回值 {#returns}

返回 `{ type: "image_url", image_url: { url } }` 形状的对象。

## 错误 {#throws}

Base64 内容块缺少 `mime_type`，或传入不支持的 `source_type` 时，抛出错误。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L232)
