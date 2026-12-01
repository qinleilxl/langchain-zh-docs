---
title: stop
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle/stop
descriptionZh: 停止音频播放，将播放位置归零，并关闭当前音频上下文。
status: translated
qualifiedName: @langchain/vue/AudioPlayerHandle.stop
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-audio-player.ts#L57
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# stop

> `AudioPlayerHandle` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

停止音频播放，将播放位置归零，并关闭当前音频上下文。没有媒体时，状态设为 `"idle"`；否则设为 `"paused"`。

## 签名 {#signature}

```typescript
stop(): void
```

## 返回值 {#returns}

`void`。

返回 [AudioPlayerHandle 的成员列表](https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle#member-stop-7)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-audio-player.ts#L57)。
