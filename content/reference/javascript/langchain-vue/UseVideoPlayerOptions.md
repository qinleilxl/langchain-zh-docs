---
title: UseVideoPlayerOptions
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/UseVideoPlayerOptions
descriptionZh: useVideoPlayer 的配置选项，可在对象 URL 就绪时自动开始播放。
status: translated
qualifiedName: @langchain/vue/UseVideoPlayerOptions
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-video-player.ts#L13
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# UseVideoPlayerOptions

> `@langchain/vue` 接口

`useVideoPlayer` 的配置选项，可在对象 URL 就绪时自动开始播放。

## 签名 {#signature}

```javascript
interface UseVideoPlayerOptions
```

## 属性 {#properties}

### `autoPlay` {#member-autoPlay-0}

`autoPlay?: boolean`

Blob URL 就绪后立即播放。自动播放受浏览器策略限制；可搭配 `<video muted>` 使用静音自动播放。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-video-player.ts#L13)。
