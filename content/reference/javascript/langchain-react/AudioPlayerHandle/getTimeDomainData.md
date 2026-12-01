---
title: "getTimeDomainData"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/getTimeDomainData"
descriptionZh: "从内部 `AnalyserNode` 读取当前时域的波形字节快照，共 256 个样本。"
status: "translated"
qualifiedName: "@langchain/react/AudioPlayerHandle/getTimeDomainData"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L147"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# getTimeDomainData

所属类型：[`AudioPlayerHandle`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle#member-getTimeDomainData-1)。

从内部 `AnalyserNode` 读取当前时域的波形字节快照，共 256 个样本。音频图尚未连接或环境不支持 Web Audio 时返回 `undefined`。

## 签名 {#signature}

```javascript
getTimeDomainData(): Uint8Array<ArrayBufferLike> | undefined
```

## 返回值 {#returns}

`Uint8Array<ArrayBufferLike> | undefined`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L147)。
