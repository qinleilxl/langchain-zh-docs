---
title: useVideoPlayer
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/useVideoPlayer
descriptionZh: 将 VideoMedia 句柄绑定到调用方提供的 <video> 元素。
status: translated
qualifiedName: @langchain/vue/useVideoPlayer
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-video-player.ts#L64
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# useVideoPlayer

> `@langchain/vue` 函数

将 `VideoMedia` 句柄绑定到调用方提供的 `<video>` 元素。

Vue 用法：

- `videoRef` 接受原始的 `HTMLVideoElement`、`Ref<...>` 或 getter。可在模板中使用 `<video ref="video" />`，然后直接传入模板 ref。
- 此组合式函数不会插入 DOM 元素，也不会改动布局。
- 作用域销毁或 `media` 变化时，组合式函数会调用 `media.revoke()`，释放对象 URL。

## 签名 {#signature}

```javascript
useVideoPlayer(videoRef: MaybeRefOrGetter<HTMLVideoElement | null | undefined>, media: MaybeRefOrGetter<VideoMedia | undefined>, options?: UseVideoPlayerOptions): VideoPlayerHandle
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `videoRef` | `MaybeRefOrGetter<HTMLVideoElement \| null \| undefined>` | 是 | 指向 `<video>` 元素的响应式引用。 |
| `media` | `MaybeRefOrGetter<VideoMedia \| undefined>` | 是 | 来自 `useVideo` 的视频句柄。 |
| `options` | `UseVideoPlayerOptions` | 否 | 是否自动播放。 |

## 返回值 {#returns}

`VideoPlayerHandle`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-video-player.ts#L64)
