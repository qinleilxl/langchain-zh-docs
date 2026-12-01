---
title: "play"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/play"
descriptionZh: "开始播放视频或从当前位置继续。"
status: "translated"
qualifiedName: "@langchain/react/VideoPlayerHandle/play"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-video-player.ts#L34"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# play

所属接口：[`VideoPlayerHandle`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle#member-play-1)。

开始播放视频或从当前位置继续。 如果媒体或视频元素还没有准备好，Hook 会先进入缓冲状态；媒体 Blob URL 可用时，按请求开始播放。底层视频播放失败会通过 `error` 和 `status` 报告。

## 签名 {#signature}

```javascript
play()
```

## 返回值 {#returns}

`void`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-video-player.ts#L34)。
