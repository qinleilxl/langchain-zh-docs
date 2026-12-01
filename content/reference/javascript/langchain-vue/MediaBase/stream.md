---
title: stream
kind: property
source: https://reference.langchain.com/javascript/langchain-vue/MediaBase/stream
descriptionZh: 实时读取媒体字节的流。
status: translated
qualifiedName: @langchain/vue/MediaBase.stream
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L108
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# stream

> `MediaBase` 的属性，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

实时读取媒体字节的流。

流只在首次访问时创建。对于随消息传输的数据，流先提供已累积的全部字节（[`partialBytes`](https://reference.langchain.com/javascript/langchain-vue/MediaBase/partialBytes)），再接收后续数据块。对于以 URL 提供的媒体，首次访问会触发 `fetch()`，并将响应体传入流中。

重复访问时，得到的是同一个 `ReadableStream` 实例。可以先用一个读取器读取数据，释放锁后再获取新的读取器，例如 React StrictMode 再次执行副作用时。`ReadableStream.locked` 的标准语义不允许多个读取器同时读取。确实需要多个消费者同时读取时，请使用 `stream.tee()`。

## 签名 {#signature}

```typescript
readonly stream: ReadableStream<Uint8Array>
```

返回 [MediaBase 的成员列表](https://reference.langchain.com/javascript/langchain-vue/MediaBase#member-stream-10)。

## 相关类型 {#related-types}

[`ReadableStream`](https://developer.mozilla.org/en-US/docs/Web/API/ReadableStream)、[`Uint8Array`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L108)。
