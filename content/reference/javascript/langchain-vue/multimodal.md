---
title: "多模态媒体"
kind: "module"
source: "https://reference.langchain.com/javascript/langchain-vue/multimodal"
descriptionZh: "使用 Vue 组合式函数组装多模态媒体流、对象 URL 与播放器。"
status: "translated"
qualifiedName: "@langchain/vue/multimodal"
version: "1.2.14"
sourceDate: "2026-11-14"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE"
---

# 多模态媒体

> `@langchain/vue`

[`useAudio`](https://reference.langchain.com/javascript/langchain-vue/useAudio)、[`useImages`](https://reference.langchain.com/javascript/langchain-vue/useImages)、[`useVideo`](https://reference.langchain.com/javascript/langchain-vue/useVideo) 和 [`useFiles`](https://reference.langchain.com/javascript/langchain-vue/useFiles) 从协议流中组装多模态内容块。每个组合式函数返回一个媒体句柄数组，目标命名空间中每条包含匹配内容块的消息对应一个句柄。

> **可运行示例：** [流式传输示例集](https://github.com/langchain-ai/streaming-cookbook)中的 [`multimodal`](https://github.com/langchain-ai/streaming-cookbook/tree/main/typescript/multimodal) 故事应用，从指定作用域的图节点流式传输故事文本、生成图像、语音旁白和视频。

## 句柄结构 {#handle-shape}

每个媒体句柄都提供以下核心字段，并按媒体类型添加相应字段：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `string` | 媒体块的稳定 ID。 |
| `messageId` | `string` | 所属消息的 ID。 |
| `partialBytes` | `Uint8Array \| undefined` | 流式传输期间持续累积的字节缓冲区。 |
| `blob` | `Blob \| undefined` | 收到 `message-finish` 时填充的最终 `Blob`。 |
| `objectURL` | `string \| undefined` | 最终 `Blob` 的对象 URL，会自动释放。 |
| `error` | `unknown` | 提供明确的错误信息。 |
| `mimeType` | `string \| undefined` | 声明的 MIME 类型。 |

> **版本说明：** 上表沿用官方指南的简写。就本页对应版本的 [`MediaBase` 类型声明](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts) 而言，`blob` 是 `Promise<Blob>`，`objectURL` 是 `Promise<string>`，音频的 `transcript` 是 `Promise<string | undefined>`。其中尺寸和时长等额外字段应以实际媒体句柄的类型声明为准。

各媒体类型的额外字段：

| 组合式函数 | 额外字段 |
| --- | --- |
| `useAudio` | `transcript?: string`、`duration?: number`、`sampleRate?: number` |
| `useImages` | `width?: number`、`height?: number` |
| `useVideo` | `duration?: number`、`width?: number`、`height?: number` |
| `useFiles` | `filename?: string`、`size?: number` |

## 媒体组合式函数 {#media-hooks}

```ts
import { useAudio, useImages, useVideo, useFiles } from "@langchain/vue";

const audios = useAudio(stream);
const images = useImages(stream);
const videos = useVideo(stream);
const files = useFiles(stream);
```

每个函数都接受可选的 `target` 参数（子智能体、子图或 `{ namespace }`），用于限定订阅作用域。参见[**选择器**](https://reference.langchain.com/javascript/langchain-vue/selectors)。

## `useMediaURL` {#usemediaurl}

[`useMediaURL`](https://reference.langchain.com/javascript/langchain-vue/useMediaURL) 将媒体句柄转换为稳定的 Blob URL，可用作 `<audio>`、`<img>` 或 `<video>` 的 `src`。它负责管理对象 URL 的生命周期：按需创建 URL，并在承载它的 Vue 作用域卸载或输入的媒体值变化时释放 URL。

```vue
<script setup lang="ts">
import { computed } from "vue";
import { useAudio, useAudioPlayer, useMediaURL } from "@langchain/vue";

const audio = useAudio(stream);
const latest = computed(() => audio.value.at(-1));
const player = useAudioPlayer(latest);
const downloadUrl = useMediaURL(latest);
</script>

<template>
  <button v-if="latest" @click="player.status === 'playing' ? player.pause() : player.play()">
    {{ player.status === "playing" ? "Pause" : "Play" }}
  </button>
  <a v-if="downloadUrl" :href="downloadUrl" download> Download </a>
</template>
```

`useMediaURL(undefined)` 返回 `undefined`，因此无需在调用前判断有无媒体句柄。

## `useAudioPlayer` / `useVideoPlayer` {#useaudioplayer--usevideoplayer}

[`useAudioPlayer`](https://reference.langchain.com/javascript/langchain-vue/useAudioPlayer) 和 [`useVideoPlayer`](https://reference.langchain.com/javascript/langchain-vue/useVideoPlayer) 在媒体组合式函数之上提供封装好的播放器句柄和播放、暂停、跳转所需的状态：

```vue
<script setup lang="ts">
import { computed } from "vue";
import { useAudio, useAudioPlayer } from "@langchain/vue";

const audio = useAudio(stream);
const latest = computed(() => audio.value.at(-1));
const player = useAudioPlayer(latest, { autoPlay: true });
</script>

<template>
  <div>
    <button @click="player.toggle">
      {{ player.isPlaying ? "Pause" : "Play" }}
    </button>
    <progress :value="player.currentTime" :max="player.duration" />
  </div>
</template>
```

`useVideoPlayer` 为视频句柄提供同样的访问方式。

## API 参考 {#api-reference}

### 类 {#classes}

- [`MediaAssemblyError`](https://reference.langchain.com/javascript/langchain-vue/MediaAssemblyError)：媒体句柄在消息完成前发生故障时的结构化错误；可从 partialBytes 取得失败前已累计的数据。

### 函数 {#functions}

- [`useAudio`](https://reference.langchain.com/javascript/langchain-vue/useAudio)：订阅指定作用域的音频流，可实时读取已累积的字节，收到消息完成事件后得到最终媒体数据。
- [`useImages`](https://reference.langchain.com/javascript/langchain-vue/useImages)：订阅指定作用域的图像流，可用 useMediaURL 获取图像地址。
- [`useVideo`](https://reference.langchain.com/javascript/langchain-vue/useVideo)：订阅指定作用域的视频流，可用 useMediaURL 获取视频地址。
- [`useFiles`](https://reference.langchain.com/javascript/langchain-vue/useFiles)：订阅指定作用域的文件流，可用 useMediaURL 获取下载地址。
- [`useMediaURL`](https://reference.langchain.com/javascript/langchain-vue/useMediaURL)：从媒体句柄解析可供播放器、图像或下载链接使用的响应式 URL；尚未就绪时为 undefined。
- [`useAudioPlayer`](https://reference.langchain.com/javascript/langchain-vue/useAudioPlayer)：为音频句柄提供渐进式播放，无论使用流式 PCM 还是容器格式，调用方式相同。
- [`useVideoPlayer`](https://reference.langchain.com/javascript/langchain-vue/useVideoPlayer)：把视频句柄绑定到调用方提供的 video 元素，支持传入元素、ref 或 getter。

### 接口 {#interfaces}

- [`AudioPlayerHandle`](https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle)：useAudioPlayer 返回的播放控制和实时状态。状态是 Vue ref，控制方法是普通函数。
- [`VideoPlayerHandle`](https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle)：useVideoPlayer 返回的播放控制和实时状态，与 AudioPlayerHandle 的共有部分使用同样的结构。
- [`AudioMedia`](https://reference.langchain.com/javascript/langchain-vue/AudioMedia)：MediaAssembler 返回的音频句柄；所属消息仍在进行时可实时读取已收到的数据。
- [`ImageMedia`](https://reference.langchain.com/javascript/langchain-vue/ImageMedia)：MediaAssembler 返回的图像句柄；所属消息仍在进行时可实时读取已收到的数据。
- [`VideoMedia`](https://reference.langchain.com/javascript/langchain-vue/VideoMedia)：MediaAssembler 返回的视频句柄；所属消息仍在进行时可实时读取已收到的数据。
- [`FileMedia`](https://reference.langchain.com/javascript/langchain-vue/FileMedia)：MediaAssembler 返回的文件句柄；所属消息仍在进行时可实时读取已收到的数据。

### 类型别名 {#types}

- [`AnyMediaHandle`](https://reference.langchain.com/javascript/langchain-vue/AnyMediaHandle)
