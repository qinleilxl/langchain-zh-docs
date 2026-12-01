---
title: AudioPlayerHandle
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle
descriptionZh: 使用 Vue ref 暴露实时状态的音频播放器句柄。
status: translated
qualifiedName: @langchain/vue/AudioPlayerHandle
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-audio-player.ts#L52
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# AudioPlayerHandle

> `@langchain/vue` 接口

`useAudioPlayer` 返回的播放器控制方法和实时状态。实时状态使用 Vue ref，模板可以自动解包；所有命令式操作都是普通函数。

## 签名 {#signature}

```javascript
interface AudioPlayerHandle
```

## 属性 {#properties}

### `currentTime` {#member-currentTime-0}

`readonly currentTime: Readonly<Ref<number>>`

当前播放位置，单位为秒。

### `duration` {#member-duration-1}

`readonly duration: Readonly<Ref<number | undefined>>`

总时长，单位为秒。尚未获得时长时为 `undefined`。

### `error` {#member-error-2}

`readonly error: Readonly<Ref<Error | undefined>>`

播放器最近的错误；无错误时为 `undefined`。

### `level` {#member-level-3}

`readonly level: Readonly<Ref<number>>`

上一次分析所得音频帧的均方根（RMS）电平，范围为 `[0, 1]`。

### `status` {#member-status-4}

`readonly status: Readonly<Ref<PlayerStatus>>`

播放器的生命周期状态。

### `strategy` {#member-strategy-5}

`readonly strategy: Readonly<Ref<"pcm" | "element">>`

当前使用的播放策略：流式 PCM 或媒体元素。

## 方法 {#methods}

### `getFrequencyData` {#member-getFrequencyData-0}

`getFrequencyData(): Uint8Array | undefined`

读取音频频域数据。

[查看 `getFrequencyData` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle/getFrequencyData)。

### `getTimeDomainData` {#member-getTimeDomainData-1}

`getTimeDomainData(): Uint8Array | undefined`

读取音频时域数据。

[查看 `getTimeDomainData` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle/getTimeDomainData)。

### `pause` {#member-pause-2}

`pause(): void`

暂停播放。

[查看 `pause` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle/pause)。

### `play` {#member-play-3}

`play(): void`

开始或恢复播放。

[查看 `play` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle/play)。

### `playToEnd` {#member-playToEnd-4}

`playToEnd(): Promise<void>`

发起播放并等待播放器进入停止播放的状态，具体约定见方法参考。

[查看 `playToEnd` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle/playToEnd)。

### `reset` {#member-reset-5}

`reset(): void`

将播放器重置到初始播放位置。

[查看 `reset` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle/reset)。

### `seek` {#member-seek-6}

`seek(seconds: number): void`

跳转到指定播放位置，参数单位为秒。

[查看 `seek` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle/seek)。

### `stop` {#member-stop-7}

`stop(): void`

停止播放。

[查看 `stop` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle/stop)。

### `toggle` {#member-toggle-8}

`toggle(): void`

切换播放和暂停。

[查看 `toggle` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle/toggle)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-audio-player.ts#L52)。
