---
title: MessageContentImageUrl
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/MessageContentImageUrl
descriptionZh: 表示旧式图像地址消息块。
status: translated
qualifiedName: "@langchain/core/messages/MessageContentImageUrl"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L22
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# MessageContentImageUrl

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

表示旧式图像地址消息块。

当提供商要求旧式图像输入格式时，可用此结构表示图像。新代码宜使用标准多模态内容块。

## 签名 {#signature}

```typescript
export type MessageContentImageUrl = {
  type: "image_url";
  image_url: string | { url: string; detail?: ImageDetail };
};
```

## 属性 {#properties}

### `image_url` {#member-image_url-0}

类型：`string | { url: string; detail?: ImageDetail }`。必填。可直接提供图像地址，也可在对象中附带可选的 [`ImageDetail`](https://reference.langchain.com/javascript/langchain-core/messages/ImageDetail)。

### `type` {#member-type-1}

类型：`"image_url"`。必填。区分其他消息块的类型标记。

## 弃用说明 {#deprecated}

旧版数据内容块已弃用，请改用 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L22)
