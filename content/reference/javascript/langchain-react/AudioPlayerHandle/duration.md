---
title: "duration"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/duration"
descriptionZh: "已知时返回总时长，单位为秒。"
status: "translated"
qualifiedName: "@langchain/react/AudioPlayerHandle/duration"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L118"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# duration

所属类型：[`AudioPlayerHandle`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle#member-duration-1)。

已知时返回总时长，单位为秒。元素策略在触发 `loadedmetadata` 后提供，PCM 策略保持为 `undefined`，因为收到 `message-finish` 之前无法得知 PCM 流的完整时长。

## 签名 {#signature}

```javascript
duration: number
```

此属性在固定版本中为可选；上方生成的签名省略了可选标记。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L118)。
