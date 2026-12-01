---
title: "playToEnd"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/playToEnd"
descriptionZh: "在下次进入 `finished`、`paused` 或 `idle` 状态时兑现；进入 `\"error\"` 时拒绝。"
status: "translated"
qualifiedName: "@langchain/react/AudioPlayerHandle/playToEnd"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L105"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# playToEnd

所属类型：[`AudioPlayerHandle`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle#member-playToEnd-4)。

在下次进入 `finished`、`paused` 或 `idle` 状态时兑现；进入 `"error"` 时拒绝。调用 `stop()` 或 `reset()` 会使未完成的 Promise 立即兑现。当前暂停或空闲时调用 `playToEnd()` 会同时调用 `play()`。

## 签名 {#signature}

```javascript
playToEnd(): Promise<void>
```

## 返回值 {#returns}

`Promise<void>`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L105)。
