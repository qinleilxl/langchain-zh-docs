---
title: seek
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle/seek
descriptionZh: 将音频播放位置设为指定的秒数。
status: translated
qualifiedName: @langchain/vue/AudioPlayerHandle.seek
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-audio-player.ts#L63
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# seek

> `AudioPlayerHandle` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

将音频播放位置设为指定的秒数。该方法仅在使用 `"element"` 策略且音频元素已就绪时有效；对于 `"pcm"` 策略，调用不会执行操作。

## 签名 {#signature}

```typescript
seek(seconds: number): void
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `seconds` | `number` | 是 | 从媒体开头起算的秒数。 |

## 返回值 {#returns}

`void`。

返回 [AudioPlayerHandle 的成员列表](https://reference.langchain.com/javascript/langchain-vue/AudioPlayerHandle#member-seek-6)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-audio-player.ts#L63)。
