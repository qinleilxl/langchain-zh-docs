---
title: UseAudioPlayerOptions
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/UseAudioPlayerOptions
descriptionZh: useAudioPlayer 的配置选项，包括自动播放、PCM 参数以及播放策略。
status: translated
qualifiedName: @langchain/vue/UseAudioPlayerOptions
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-audio-player.ts#L24
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# UseAudioPlayerOptions

> `@langchain/vue` 接口

`useAudioPlayer` 的配置选项，包括自动播放、PCM 参数以及播放策略。

## 签名 {#signature}

```javascript
interface UseAudioPlayerOptions
```

## 属性 {#properties}

### `autoPlay` {#member-autoPlay-0}

`autoPlay?: boolean`

PCM 策略在收到首字节后开始播放；`element` 策略等待 Blob 就绪。受浏览器自动播放政策约束：如果用户尚未与页面交互，底层 `play()` 可能被拒绝，组合式函数会进入 `"error"` 状态。

### `pcm` {#member-pcm-1}

`pcm?: { sampleRate?: number; channels?: number }`

PCM 策略的覆盖设置。`element` 或 WAV 播放忽略此选项。`sampleRate` 的单位为 Hz，默认为 `24000`；`channels` 默认为 `1`（单声道）。

### `pcmMimePrefixes` {#member-pcmMimePrefixes-2}

`pcmMimePrefixes?: readonly string[]`

额外指定按原始 PCM16 处理的 MIME 类型前缀。

### `strategy` {#member-strategy-3}

`strategy?: "auto" | "pcm" | "element"`

强制使用指定的播放策略，默认为 `"auto"`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-audio-player.ts#L24)。
