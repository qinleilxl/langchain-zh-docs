---
title: blob
kind: property
source: https://reference.langchain.com/javascript/langchain-vue/MediaBase/blob
descriptionZh: 对于随消息传输的媒体数据，收到 `message-finish` 后，`Promise` 兑现为由所有接收字节拼接成的 `Blob`。
status: translated
qualifiedName: @langchain/vue/MediaBase.blob
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L111
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# blob

> `MediaBase` 的属性，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

对于随消息传输的媒体数据，收到 `message-finish` 后，`Promise` 兑现为由所有接收字节拼接成的 `Blob`。对于以 [`url`](https://reference.langchain.com/javascript/langchain-vue/MediaBase/url) 提供的媒体，则在首次访问时开始获取，获取完成后兑现为 `Blob`。

## 签名 {#signature}

```typescript
readonly blob: Promise<Blob>
```

返回 [MediaBase 的成员列表](https://reference.langchain.com/javascript/langchain-vue/MediaBase#member-blob-0)。

## 相关类型 {#related-types}

[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)、[`Blob`](https://developer.mozilla.org/en-US/docs/Web/API/Blob)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L111)。
