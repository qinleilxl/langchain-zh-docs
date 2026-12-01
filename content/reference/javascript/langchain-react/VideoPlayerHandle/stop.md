---
title: "stop"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/stop"
descriptionZh: "停止视频播放并将进度归零。"
status: "translated"
qualifiedName: "@langchain/react/VideoPlayerHandle/stop"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-video-player.ts#L36"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# stop

所属接口：[`VideoPlayerHandle`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle#member-stop-5)。

停止视频播放并将进度归零。 取消待执行的播放请求，并将播放位置设为 0。没有媒体时状态回到 `"idle"`；仍有媒体时设为 `"paused"`。

## 签名 {#signature}

```javascript
stop()
```

## 返回值 {#returns}

`void`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-video-player.ts#L36)。
