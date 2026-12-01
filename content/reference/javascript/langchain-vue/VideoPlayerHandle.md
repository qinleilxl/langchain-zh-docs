---
title: VideoPlayerHandle
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle
descriptionZh: 使用 Vue ref 暴露实时状态的视频播放器句柄。
status: translated
qualifiedName: @langchain/vue/VideoPlayerHandle
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-video-player.ts#L27
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# VideoPlayerHandle

> `@langchain/vue` 接口

`useVideoPlayer` 返回的播放器控制方法和实时状态。它和 `AudioPlayerHandle` 的共有部分使用同样的结构。

## 签名 {#signature}

```javascript
interface VideoPlayerHandle
```

## 属性 {#properties}

### `currentTime` {#member-currentTime-0}

`readonly currentTime: Readonly<Ref<number>>`

当前播放位置，单位为秒。

### `duration` {#member-duration-1}

`readonly duration: Readonly<Ref<number | undefined>>`

视频元素解析完 Blob 后得到的总时长，单位为秒。

### `error` {#member-error-2}

`readonly error: Readonly<Ref<Error | undefined>>`

播放器最近的错误；无错误时为 `undefined`。

[查看 `error` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle/error)。

### `status` {#member-status-3}

`readonly status: Readonly<Ref<PlayerStatus>>`

播放器的生命周期状态。

## 方法 {#methods}

### `pause` {#member-pause-0}

`pause(): void`

暂停播放。

[查看 `pause` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle/pause)。

### `play` {#member-play-1}

`play(): void`

开始或恢复播放。

[查看 `play` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle/play)。

### `playToEnd` {#member-playToEnd-2}

`playToEnd(): Promise<void>`

调用时触发 `play()`。下一次进入 `finished`、`paused` 或 `idle` 状态时兑现；进入 `"error"` 状态时拒绝。

[查看 `playToEnd` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle/playToEnd)。

### `reset` {#member-reset-3}

`reset(): void`

将播放器重置到初始播放位置。

[查看 `reset` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle/reset)。

### `seek` {#member-seek-4}

`seek(seconds: number): void`

跳转到指定播放位置，参数单位为秒。

[查看 `seek` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle/seek)。

### `stop` {#member-stop-5}

`stop(): void`

停止播放。

[查看 `stop` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle/stop)。

### `toggle` {#member-toggle-6}

`toggle(): void`

切换播放和暂停。

[查看 `toggle` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle/toggle)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-video-player.ts#L27)。
