---
title: objectURL
kind: property
source: https://reference.langchain.com/javascript/langchain-vue/MediaBase/objectURL
descriptionZh: 按需创建并缓存媒体对象 URL。
status: translated
qualifiedName: @langchain/vue/MediaBase.objectURL
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L119
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# objectURL

> `MediaBase` 的属性，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

首次访问时调用 `URL.createObjectURL`，从 [`blob`](https://reference.langchain.com/javascript/langchain-vue/MediaBase/blob) 创建对象 URL。创建后会缓存该 URL，后续访问返回同一个 URL。调用 [`revoke`](https://reference.langchain.com/javascript/langchain-vue/MediaBase/revoke) 可以释放它，下次访问会生成新的 URL。为防止资源未被释放，[`close`](https://reference.langchain.com/javascript/langchain-vue/ThreadStream/close) 会自动撤销该 URL。

## 签名 {#signature}

```typescript
readonly objectURL: Promise<string>
```

返回 [MediaBase 的成员列表](https://reference.langchain.com/javascript/langchain-vue/MediaBase#member-objectURL-8)。

## 相关类型 {#related-types}

[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L119)。
