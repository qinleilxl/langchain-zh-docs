---
title: play
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle/play
descriptionZh: 开始或继续播放视频。
status: translated
qualifiedName: @langchain/vue/VideoPlayerHandle.play
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-video-player.ts#L29
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# play

> `VideoPlayerHandle` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

开始或继续播放视频。没有媒体，或播放器已处于 `"error"` 状态时，不会执行操作。若媒体已提供但视频元素尚不可用，状态会设为 `"buffering"`。

## 签名 {#signature}

```typescript
play(): void
```

## 返回值 {#returns}

`void`。

返回 [VideoPlayerHandle 的成员列表](https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle#member-play-1)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-video-player.ts#L29)。
