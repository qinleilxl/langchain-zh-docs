---
title: partialBytes
kind: property
source: https://reference.langchain.com/javascript/langchain-vue/MediaBase/partialBytes
descriptionZh: 已接收媒体字节的当前快照。
status: translated
qualifiedName: @langchain/vue/MediaBase.partialBytes
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L122
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# partialBytes

> `MediaBase` 的属性，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

已接收媒体字节的当前快照。随着新字节到达，后续读取会取得更新的快照；媒体完成后，可以读取到最终的字节数据。

## 签名 {#signature}

```typescript
readonly partialBytes: Uint8Array
```

返回 [MediaBase 的成员列表](https://reference.langchain.com/javascript/langchain-vue/MediaBase#member-partialBytes-9)。

## 相关类型 {#related-types}

[`Uint8Array`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L122)。
