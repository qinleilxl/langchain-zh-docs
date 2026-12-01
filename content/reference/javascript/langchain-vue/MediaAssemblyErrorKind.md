---
title: MediaAssemblyErrorKind
kind: alias
source: https://reference.langchain.com/javascript/langchain-vue/MediaAssemblyErrorKind
descriptionZh: 媒体句柄提前结束时的故障类型。
status: translated
qualifiedName: @langchain/vue/MediaAssemblyErrorKind
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L32
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# MediaAssemblyErrorKind

> `@langchain/vue` 类型别名

媒体句柄提前结束时的故障类型。

- `"message-error"`：上游消息在完成之前发出了 `error` 事件。
- `"stream-closed"`：尚未收到 `message-finish`，传输流就已关闭，例如线程关闭或连接中断。
- `"fetch-failed"`：内容块来自 `url`，惰性执行的 `fetch()` 被拒绝，例如因 CORS、404、5xx 或网络错误。

## 签名 {#signature}

```javascript
MediaAssemblyErrorKind: "message-error" | "stream-closed" | "fetch-failed"
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L32)。
