---
title: "PlayerStatus"
kind: "alias"
source: "https://reference.langchain.com/javascript/langchain-react/PlayerStatus"
descriptionZh: "音频或视频播放器的生命周期状态。"
status: "translated"
qualifiedName: "@langchain/react/PlayerStatus"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L15"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# PlayerStatus

> `@langchain/react`

`useAudioPlayer` 和 `useVideoPlayer` 返回的播放器状态。使用单一枚举而非多个布尔值，可以避免相互矛盾的状态组合，也便于用 `switch` 逐一处理。

## 签名 {#signature}

```javascript
PlayerStatus: "idle" | "buffering" | "playing" | "paused" | "finished" | "error"
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L15)。
