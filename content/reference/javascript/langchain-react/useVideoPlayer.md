---
title: "useVideoPlayer"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/useVideoPlayer"
descriptionZh: "将视频句柄绑定到调用方渲染的视频元素并管理播放状态。"
status: "translated"
qualifiedName: "@langchain/react/useVideoPlayer"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-video-player.ts#L75"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# useVideoPlayer

> `@langchain/react`

将 `VideoMedia` 句柄绑定到由调用方提供的 `<video>` 元素。

### 使用约定 {#contract}

- 调用方自行渲染 `<video ref={videoRef}>`，并设置需要的样式。Hook 不插入 DOM，也不覆盖布局。
- 收到 `message-finish` 时，Hook 创建底层 Blob URL 并赋给 `video.src`。此版本不支持对容器视频渐进式播放，例如使用 MSE 播放分段 MP4 或 WebM。在 Blob 准备就绪前，`status` 保持为 `"buffering"`。
- 元素事件（`play`、`pause`、`ended`、`timeupdate`、`loadedmetadata` 和 `error`）会转换为共用的 `PlayerStatus` 状态。
- 组件卸载时，调用 `media.revoke()` 释放对象 URL。

## 签名 {#signature}

```javascript
useVideoPlayer(videoRef: RefObject<HTMLVideoElement | null>, media: VideoMedia | undefined, options?: UseVideoPlayerOptions): VideoPlayerHandle
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|------|------|
| <span id="videoRef"></span>`videoRef` | `RefObject<HTMLVideoElement \| null>` | 是 | 调用方所渲染的 `<video>` 元素的 ref。 |
| <span id="media"></span>`media` | `VideoMedia \| undefined` | 是 | 来自 `useVideo` 的视频句柄，尚不可用时为 `undefined`。 |
| <span id="options"></span>`options` | `UseVideoPlayerOptions` | 否 | 控制是否自动播放的选项。 |

## 返回值 {#returns}

`VideoPlayerHandle`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-video-player.ts#L75)。
