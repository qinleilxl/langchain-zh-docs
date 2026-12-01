---
title: pause
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle/pause
descriptionZh: 暂停音频播放，保留当前播放位置。
status: translated
qualifiedName: @langchain/vue/AudioPlayerHandle.pause
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-audio-player.ts#L56
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# pause

> `AudioPlayerHandle` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

暂停音频播放，保留当前播放位置。若状态原为 `"playing"` 或 `"buffering"`，则切换为 `"paused"`。

## 签名 {#signature}

```typescript
pause(): void
```

## 返回值 {#returns}

`void`。

返回 [AudioPlayerHandle 的成员列表](https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle#member-pause-2)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-audio-player.ts#L56)。
