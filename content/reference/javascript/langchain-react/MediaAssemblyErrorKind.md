---
title: "MediaAssemblyErrorKind"
kind: "alias"
source: "https://reference.langchain.com/javascript/langchain-react/MediaAssemblyErrorKind"
descriptionZh: "导致媒体句柄提前失败的错误类别。"
status: "translated"
qualifiedName: "@langchain/react/MediaAssemblyErrorKind"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L32"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# MediaAssemblyErrorKind

> `@langchain/react`

可使媒体句柄在组装完成前失败的类别：

- `"message-error"`：上游消息在完成前发出了 `error` 事件。
- `"stream-closed"`：收到 `message-finish` 前传输流已关闭，例如线程关闭或连接中断。
- `"fetch-failed"`：该块以 `url` 为数据源，按需发起的 `fetch()` 请求失败，例如 CORS、404、5xx 或网络错误。

## 签名 {#signature}

```javascript
MediaAssemblyErrorKind: "message-error" | "stream-closed" | "fetch-failed"
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L32)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
