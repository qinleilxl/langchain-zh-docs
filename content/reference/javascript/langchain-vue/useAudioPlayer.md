---
title: useAudioPlayer
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/useAudioPlayer
descriptionZh: 为 AudioMedia 句柄提供渐进式音频播放。
status: translated
qualifiedName: @langchain/vue/useAudioPlayer
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-audio-player.ts#L314
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# useAudioPlayer

> `@langchain/vue` 函数

为 `AudioMedia` 句柄提供渐进式音频播放。无论使用流式 PCM 还是由 `HTMLAudioElement` 播放的容器格式，调用方式都相同。

完整行为可参阅 React 绑定中的 `useAudioPlayer`。Vue 版本提供相同的接口约定，但用响应式 ref 代替 React 状态值。

## 签名 {#signature}

```javascript
useAudioPlayer(media: MaybeRefOrGetter<AudioMedia | undefined>, options?: UseAudioPlayerOptions): AudioPlayerHandle
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `media` | `MaybeRefOrGetter<AudioMedia \| undefined>` | 是 | 来自 `useAudio` 的音频句柄（ref 或 getter）。 |
| `options` | `UseAudioPlayerOptions` | 否 | 播放策略覆盖项及 PCM 格式提示。 |

## 返回值 {#returns}

`AudioPlayerHandle`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-audio-player.ts#L314)
