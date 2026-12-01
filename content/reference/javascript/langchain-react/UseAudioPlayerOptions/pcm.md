---
title: "pcm"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/UseAudioPlayerOptions/pcm"
descriptionZh: "覆盖 PCM 策略使用的格式。"
status: "translated"
qualifiedName: "@langchain/react/UseAudioPlayerOptions/pcm"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L44"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# pcm

所属类型：[`UseAudioPlayerOptions`](https://reference.langchain.com/javascript/langchain-react/UseAudioPlayerOptions#member-pcm-1)。

覆盖 PCM 策略使用的格式。支持采样率 `sampleRate`（单位 Hz，默认 `24000`）和声道数 `channels`（默认 `1`，即单声道）。元素策略忽略该设置；WAV 流以自己的 RIFF `fmt ` 数据块为准。

## 签名 {#signature}

```javascript
pcm: __type
```

固定版本的具体类型是 `{ sampleRate?: number; channels?: number } | undefined`。

此属性在固定版本中为可选；上方生成的签名省略了可选标记。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L44)。
