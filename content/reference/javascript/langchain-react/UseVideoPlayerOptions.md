---
title: "UseVideoPlayerOptions"
kind: "interface"
source: "https://reference.langchain.com/javascript/langchain-react/UseVideoPlayerOptions"
descriptionZh: "配置视频 Blob URL 可用时是否自动开始播放。"
status: "translated"
qualifiedName: "@langchain/react/UseVideoPlayerOptions"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-video-player.ts#L18"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# UseVideoPlayerOptions

> `@langchain/react`

`useVideoPlayer` 的选项。目前包含自动播放开关。

## 签名 {#signature}

```javascript
interface UseVideoPlayerOptions
```

## 属性 {#properties}

### `autoPlay` {#member-autoPlay-0}

类型：`boolean | undefined`。

Blob URL 准备好后开始播放。受浏览器自动播放策略限制；为 `<video>` 设置 `muted={true}` 可让静音视频在没有用户手势时播放。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-video-player.ts#L18)。
