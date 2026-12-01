---
title: seek
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle/seek
descriptionZh: 将视频播放位置设为指定的秒数。
status: translated
qualifiedName: @langchain/vue/VideoPlayerHandle.seek
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-video-player.ts#L44
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# seek

> `VideoPlayerHandle` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

将视频播放位置设为指定的秒数。视频元素不可用时，调用不会执行操作。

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

返回 [VideoPlayerHandle 的成员列表](https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle#member-seek-4)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-video-player.ts#L44)。
