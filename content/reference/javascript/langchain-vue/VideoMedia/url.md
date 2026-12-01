---
title: url
kind: property
source: https://reference.langchain.com/javascript/langchain-vue/VideoMedia/url
descriptionZh: 只有源内容块提供的是 `url` 而不是 `data` 时，此属性才有值。
status: translated
qualifiedName: @langchain/vue/VideoMedia.url
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L90
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# url

> `VideoMedia` 的属性，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

只有源内容块提供的是 `url` 而不是 `data` 时，此属性才有值。首次访问 [`blob`](https://reference.langchain.com/javascript/langchain-vue/MediaBase/blob)、[`stream`](https://reference.langchain.com/javascript/langchain-vue/MediaBase/stream) 或 [`objectURL`](https://reference.langchain.com/javascript/langchain-vue/MediaBase/objectURL) 时，才会从该 URL 获取媒体数据。此属性继承自 [`url`](https://reference.langchain.com/javascript/langchain-vue/MediaBase/url)。

## 签名 {#signature}

```typescript
readonly url?: string
```

返回 [VideoMedia 的成员列表](https://reference.langchain.com/javascript/langchain-vue/VideoMedia#member-url-12)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L90)。
