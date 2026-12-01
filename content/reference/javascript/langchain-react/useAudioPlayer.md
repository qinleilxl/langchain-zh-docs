---
title: "useAudioPlayer"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/useAudioPlayer"
descriptionZh: "通过统一的播放控制接口播放流式 PCM 和容器格式音频。"
status: "translated"
qualifiedName: "@langchain/react/useAudioPlayer"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L449"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# useAudioPlayer

> `@langchain/react`

渐进式播放 `AudioMedia` 句柄中的音频，为流式 PCM 和用 `HTMLAudioElement` 播放的容器音频提供统一接口。

### 播放行为 {#behaviour}

- 默认根据 `media.mimeType` 选择策略，可通过 `options.strategy` 覆盖。PCM、L16 和 WAV 均使用渐进式 Web Audio；其他 MIME 类型使用隐藏的 `HTMLAudioElement`。
- **PCM 策略。** 实时解码每个数据块，在同一个 `AudioContext` 上调度播放。首批字节到达后，最多等一个数据块的时间即可开始播放。实时调度的缓冲区不支持随机访问，所以 `seek` 和 `duration` 都为 `undefined`。
- **元素策略。** `status` 保持为 `"buffering"`，直到 `message-finish` 生成 Blob URL，然后由音频元素控制播放。此策略提供 `seek` 和 `duration`。
- 两种策略都从音频图中的 `AnalyserNode` 读取数据，提供 `level`、`getFrequencyData()` 和 `getTimeDomainData()`。
- 可以安全地在 React StrictMode 模拟卸载并重新挂载。共享读取器和重放缓冲区保证再次接入时可读到与第一次相同的字节。

## 签名 {#signature}

```javascript
useAudioPlayer(media: AudioMedia | undefined, options?: UseAudioPlayerOptions): AudioPlayerHandle
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|------|------|
| <span id="media"></span>`media` | `AudioMedia \| undefined` | 是 | 来自 `useAudio` 等 Hook 的音频句柄，尚不可用时为 `undefined`。 |
| <span id="options"></span>`options` | `UseAudioPlayerOptions` | 否 | 覆盖播放策略或指定 PCM 格式的选项。 |

## 返回值 {#returns}

`AudioPlayerHandle`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L449)。
