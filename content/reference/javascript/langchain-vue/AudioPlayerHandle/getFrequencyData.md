---
title: getFrequencyData
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle/getFrequencyData
descriptionZh: 获取当前帧的音频频域数据。
status: translated
qualifiedName: @langchain/vue/AudioPlayerHandle.getFrequencyData
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-audio-player.ts#L66
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# getFrequencyData

> `AudioPlayerHandle` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

获取当前帧的音频频域数据。返回频谱各频率分量的字节值，可用于绘制频谱。

## 签名 {#signature}

```typescript
getFrequencyData(): Uint8Array | undefined
```

## 返回值 {#returns}

`Uint8Array`。音频分析器或对应的缓冲区不可用时为 `undefined`。缓冲区会重复使用，需要保留某次数据时请复制。

返回 [AudioPlayerHandle 的成员列表](https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle#member-getFrequencyData-0)。

## 相关类型 {#related-types}

[`Uint8Array`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-audio-player.ts#L66)。
