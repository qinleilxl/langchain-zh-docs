---
title: playToEnd
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle/playToEnd
descriptionZh: 开始或继续播放，并等待下一次结束、暂停、进入空闲状态或出错。
status: translated
qualifiedName: @langchain/vue/VideoPlayerHandle.playToEnd
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-video-player.ts#L39
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# playToEnd

> `VideoPlayerHandle` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

调用 [`play`](https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle/play) 开始或继续播放，并等待下一次播放结束、暂停、进入空闲状态或出错。暂停也会使等待结束，无须一直播放到媒体末尾。

## 签名 {#signature}

```javascript
playToEnd(): Promise<void>
```

## 返回值 {#returns}

返回一个 `Promise<void>`：下一次切换到 `"finished"`、`"paused"` 或 `"idle"` 时兑现；切换到 `"error"` 时拒绝，并提供播放错误。

返回 [VideoPlayerHandle 的成员列表](https://reference.langchain.com/javascript/langchain-vue/VideoPlayerHandle#member-playToEnd-2)。

## 相关类型 {#related-types}

[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-video-player.ts#L39)。
