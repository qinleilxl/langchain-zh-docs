---
title: "UseAudioPlayerOptions"
kind: "interface"
source: "https://reference.langchain.com/javascript/langchain-react/UseAudioPlayerOptions"
descriptionZh: "音频播放器的自动播放、PCM 格式及播放策略配置。"
status: "translated"
qualifiedName: "@langchain/react/UseAudioPlayerOptions"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L30"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# UseAudioPlayerOptions

> `@langchain/react`

传给 `useAudioPlayer` 的选项。所有字段均可选。默认参数（`sampleRate: 24000`、`channels: 1`）适合 OpenAI `gpt-4o-audio-preview` 的 PCM16 流，也支持上游模型发出的 WAV 流。

## 签名 {#signature}

```javascript
interface UseAudioPlayerOptions
```

## 属性 {#properties}

### `autoPlay` {#member-autoPlay-0}

类型：`boolean | undefined`。

PCM 策略收到首批字节后开始播放；元素策略等到 Blob 准备好再开始。自动播放受到浏览器策略约束。若用户尚未和页面互动，底层 `play()` 调用可能被拒绝，Hook 会进入 `"error"` 并附带说明。

### `pcm` {#member-pcm-1}

类型：`{ sampleRate?: number; channels?: number } | undefined`。

覆盖 PCM 策略使用的格式。支持采样率 `sampleRate`（单位 Hz，默认 `24000`）和声道数 `channels`（默认 `1`，即单声道）。元素策略忽略该设置；WAV 流以自己的 RIFF `fmt ` 数据块为准。

### `pcmMimePrefixes` {#member-pcmMimePrefixes-2}

类型：`readonly string[] | undefined`。

除 `audio/pcm` 和 `audio/L16` 外，应按原始 PCM16 处理的 MIME 类型前缀，例如上游报告的自定义类型 `audio/pcm16`。

### `strategy` {#member-strategy-3}

类型：`"pcm" | "element" | "auto" | undefined`。

强制选择播放策略。默认 `"auto"`，对 PCM、L16 或 WAV 使用 `"pcm"`，其他类型使用 `"element"`。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L30)。
