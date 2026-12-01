---
title: "seek"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/seek"
descriptionZh: "跳转到以秒表示的绝对时间点。"
status: "translated"
qualifiedName: "@langchain/react/AudioPlayerHandle/seek"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L125"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# seek

所属类型：[`AudioPlayerHandle`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle#member-seek-6)。

跳转到以秒表示的绝对时间点。仅元素策略提供；PCM 策略不支持在实时调度的缓冲区上随机跳转，因此该方法为 `undefined`。

## 签名 {#signature}

```javascript
seek(seconds: number)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="seconds"></span>`seconds` | `number` | 是 | 距音频开头的秒数。 |

## 返回值 {#returns}

`void`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L125)。
