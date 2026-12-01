---
title: "strategy"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/strategy"
descriptionZh: "当前使用的实现。"
status: "translated"
qualifiedName: "@langchain/react/AudioPlayerHandle/strategy"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L81"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# strategy

所属类型：[`AudioPlayerHandle`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle#member-strategy-5)。

当前使用的实现。`"pcm"` 通过 `AudioContext` 调度，在收到首批字节后最多再等一个数据块即可开始播放。`"element"` 等到 `message-finish`，再交给隐藏的 `HTMLAudioElement` 播放。

## 签名 {#signature}

```javascript
strategy: "pcm" | "element"
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L81)。
