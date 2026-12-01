---
title: "stream"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/VideoMedia/stream"
descriptionZh: "实时字节流，仅在首次访问时创建。"
status: "translated"
qualifiedName: "@langchain/react/VideoMedia/stream"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L108"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# stream

所属类型：[`VideoMedia`](https://reference.langchain.com/javascript/langchain-react/VideoMedia#member-stream-10)。

实时字节流，仅在首次访问时创建。它先提供已经累积的 `partialBytes`，再接收后续数据块。对以 URL 为数据源的块，首次访问会触发 `fetch()` 并转发响应正文。重复访问返回同一个 `ReadableStream` 引用，可以读取、释放锁后再获取读取器，例如 React StrictMode 重新运行 effect 时。`ReadableStream.locked` 阻止并行读取；确实需要多个实时使用者时，可用 `stream.tee()`。

## 签名 {#signature}

```javascript
stream: ReadableStream<Uint8Array<ArrayBufferLike>>
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L108)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
