---
title: "level"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/level"
descriptionZh: "最近一次分析的音频帧的均方根（RMS）电平，归一化到 `[0, 1]`，可直接驱动音量表。"
status: "translated"
qualifiedName: "@langchain/react/AudioPlayerHandle/level"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L132"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# level

所属类型：[`AudioPlayerHandle`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle#member-level-3)。

最近一次分析的音频帧的均方根（RMS）电平，归一化到 `[0, 1]`，可直接驱动音量表。尚未读取任何分析帧、暂停或尚未调用 `play()` 时为 0。

## 签名 {#signature}

```javascript
level: number
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L132)。
