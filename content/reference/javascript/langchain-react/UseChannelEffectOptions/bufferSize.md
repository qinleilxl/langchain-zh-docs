---
title: "bufferSize"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions/bufferSize"
descriptionZh: "投影快照最多保留的事件数，默认 4096。"
status: "translated"
qualifiedName: "@langchain/react/UseChannelEffectOptions/bufferSize"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/projections/channel.ts#L28"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# bufferSize

所属类型：[`UseChannelEffectOptions`](https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions#member-bufferSize-0)。

投影快照最多保留的事件数，默认 4096。这个上限让依赖事件重放的发现 Hook 能够应对突发的词元或媒体事件流，而不丢失最早的生命周期事件。

## 签名 {#signature}

```javascript
bufferSize: number
```

此属性在固定版本中为可选；上方生成的签名省略了可选标记。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/projections/channel.ts#L28)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
