---
title: "getFrequencyData"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/getFrequencyData"
descriptionZh: "从内部 `AnalyserNode` 读取当前频域快照，共 256 个频率分量。"
status: "translated"
qualifiedName: "@langchain/react/AudioPlayerHandle/getFrequencyData"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L140"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# getFrequencyData

所属类型：[`AudioPlayerHandle`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle#member-getFrequencyData-0)。

从内部 `AnalyserNode` 读取当前频域快照，共 256 个频率分量。音频图尚未连接或环境不支持 Web Audio 时返回 `undefined`。可在 `requestAnimationFrame` 中轮询。

## 签名 {#signature}

```javascript
getFrequencyData(): Uint8Array<ArrayBufferLike> | undefined
```

## 返回值 {#returns}

`Uint8Array<ArrayBufferLike> | undefined`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L140)。
