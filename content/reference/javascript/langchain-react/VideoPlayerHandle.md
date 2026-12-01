---
title: "VideoPlayerHandle"
kind: "interface"
source: "https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle"
descriptionZh: "视频播放器的控制方法及实时播放状态。"
status: "translated"
qualifiedName: "@langchain/react/VideoPlayerHandle"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-video-player.ts#L32"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# VideoPlayerHandle

> `@langchain/react`

`useVideoPlayer` 返回的播放控制和实时状态。共有部分与 `AudioPlayerHandle` 保持一致，方便在两个播放器之间复用调用逻辑。

## 签名 {#signature}

```javascript
interface VideoPlayerHandle
```

## 属性 {#properties}

### `currentTime` {#member-currentTime-0}

类型：`number`。

当前播放位置，单位为秒。

### `duration` {#member-duration-1}

类型：`number | undefined`。

元素解析完 Blob 后提供的总时长，单位为秒。

### `error` {#member-error-2}

类型：`Error | undefined`。

最近的播放错误；没有错误时为 `undefined`。

### `status` {#member-status-3}

类型：`PlayerStatus`。

当前播放状态，见 `PlayerStatus`。

## 方法 {#methods}

### [`pause()`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/pause) {#member-pause-0}

签名：`pause(): void`。

暂停视频。

### [`play()`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/play) {#member-play-1}

签名：`play(): void`。

开始或恢复视频播放。

### [`playToEnd()`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/playToEnd) {#member-playToEnd-2}

类型：`Promise<void>`。

在下次进入 `finished`、`paused` 或 `idle` 状态时兑现；进入 `"error"` 时拒绝。调用时会触发 `play()`。

### [`reset()`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/reset) {#member-reset-3}

签名：`reset(): void`。

将播放器重置为初始状态。

### [`seek()`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/seek) {#member-seek-4}

签名：`seek(seconds: number): void`。

跳转到以秒表示的绝对时间点。

### [`stop()`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/stop) {#member-stop-5}

签名：`stop(): void`。

停止视频播放。

### [`toggle()`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/toggle) {#member-toggle-6}

签名：`toggle(): void`。

在播放和暂停之间切换。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-video-player.ts#L32)。
