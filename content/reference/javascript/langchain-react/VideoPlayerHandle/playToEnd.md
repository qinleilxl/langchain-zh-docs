---
title: "playToEnd"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/playToEnd"
descriptionZh: "播放视频，并等待下一次终止状态切换。"
status: "translated"
qualifiedName: "@langchain/react/VideoPlayerHandle/playToEnd"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-video-player.ts#L44"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# playToEnd

所属接口：[`VideoPlayerHandle`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle#member-playToEnd-2)。

播放视频，并等待下一次终止状态切换。 调用时触发 `play()`。在下次进入 `finished`、`paused` 或 `idle` 状态时，返回的 Promise 兑现；进入 `"error"` 时拒绝。

## 签名 {#signature}

```javascript
playToEnd(): Promise<void>
```

## 返回值 {#returns}

`Promise<void>`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-video-player.ts#L44)。
