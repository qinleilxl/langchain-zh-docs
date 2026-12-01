---
title: "AudioPlayerHandle"
kind: "interface"
source: "https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle"
descriptionZh: "音频播放器的控制方法、播放状态及实时频谱和波形数据。"
status: "translated"
qualifiedName: "@langchain/react/AudioPlayerHandle"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L71"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# AudioPlayerHandle

> `@langchain/react`

`useAudioPlayer` 返回的播放控制和实时状态。可共用的部分尽量和 `useVideoPlayer` 的接口一致。

## 签名 {#signature}

```javascript
interface AudioPlayerHandle
```

## 属性 {#properties}

### `currentTime` {#member-currentTime-0}

类型：`number`。

自当前 `play()` 调用以来播放的音频秒数。调用 `reset()` 或切换媒体时重置。

### `duration` {#member-duration-1}

类型：`number | undefined`。

已知时返回总时长，单位为秒。元素策略在触发 `loadedmetadata` 后提供，PCM 策略保持为 `undefined`，因为收到 `message-finish` 之前无法得知 PCM 流的完整时长。

### `error` {#member-error-2}

类型：`Error | undefined`。

流读取器、解码器或音频元素上一次报告的错误。

### `level` {#member-level-3}

类型：`number`。

最近一次分析的音频帧的均方根（RMS）电平，归一化到 `[0, 1]`，可直接驱动音量表。尚未读取任何分析帧、暂停或尚未调用 `play()` 时为 0。

### `status` {#member-status-4}

类型：`PlayerStatus`。

当前生命周期状态，见 `PlayerStatus`。

### `strategy` {#member-strategy-5}

类型：`"pcm" | "element"`。

当前使用的实现。`"pcm"` 通过 `AudioContext` 调度，在收到首批字节后最多再等一个数据块即可开始播放。`"element"` 等到 `message-finish`，再交给隐藏的 `HTMLAudioElement` 播放。

## 方法 {#methods}

### [`getFrequencyData()`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/getFrequencyData) {#member-getFrequencyData-0}

类型：`Uint8Array<ArrayBufferLike> | undefined`。

从内部 `AnalyserNode` 读取当前频域快照，共 256 个频率分量。音频图尚未连接或环境不支持 Web Audio 时返回 `undefined`。可在 `requestAnimationFrame` 中轮询。

### [`getTimeDomainData()`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/getTimeDomainData) {#member-getTimeDomainData-1}

类型：`Uint8Array<ArrayBufferLike> | undefined`。

从内部 `AnalyserNode` 读取当前时域的波形字节快照，共 256 个样本。音频图尚未连接或环境不支持 Web Audio 时返回 `undefined`。

### [`pause()`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/pause) {#member-pause-2}

签名：`pause(): void`。

暂停播放，但保留缓冲样本与元素的播放位置。

### [`play()`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/play) {#member-play-3}

签名：`play(): void`。

开始或恢复播放。`status === "error"` 时不执行操作。

### [`playToEnd()`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/playToEnd) {#member-playToEnd-4}

类型：`Promise<void>`。

在下次进入 `finished`、`paused` 或 `idle` 状态时兑现；进入 `"error"` 时拒绝。调用 `stop()` 或 `reset()` 会使未完成的 Promise 立即兑现。当前暂停或空闲时调用 `playToEnd()` 会同时调用 `play()`。

### [`reset()`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/reset) {#member-reset-5}

签名：`reset(): void`。

回到 `"idle"` 并清除临时错误。下一次调用 `play()` 会从当前位置重新开始。

### [`seek()`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/seek) {#member-seek-6}

签名：`seek(seconds: number): void`。

跳转到以秒表示的绝对时间点。仅元素策略提供；PCM 策略不支持在实时调度的缓冲区上随机跳转，因此该方法为 `undefined`。

### [`stop()`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/stop) {#member-stop-7}

签名：`stop(): void`。

强制停止。PCM 策略释放 `AudioContext`，元素策略分离音频元素，并丢弃所有已调度任务。

### [`toggle()`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/toggle) {#member-toggle-8}

签名：`toggle(): void`。

`status === "playing" ? pause() : play()` 的简写。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L71)。
