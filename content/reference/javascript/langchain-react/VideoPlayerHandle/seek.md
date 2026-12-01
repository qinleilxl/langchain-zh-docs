---
title: "seek"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/seek"
descriptionZh: "将视频跳到以秒指定的绝对时间点。"
status: "translated"
qualifiedName: "@langchain/react/VideoPlayerHandle/seek"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-video-player.ts#L50"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# seek

所属接口：[`VideoPlayerHandle`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle#member-seek-4)。

将视频跳到以秒指定的绝对时间点。 设置视频元素的 `currentTime`，同时更新 Hook 返回的播放位置。元素尚未挂载时不执行操作。

## 签名 {#signature}

```javascript
seek(seconds: number)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="seconds"></span>`seconds` | `number` | 是 | 距视频开头的秒数。 |

## 返回值 {#returns}

`void`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-video-player.ts#L50)。
