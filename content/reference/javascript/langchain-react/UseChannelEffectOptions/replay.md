---
title: "replay"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions/replay"
descriptionZh: "控制订阅是否接收重放的历史事件。"
status: "translated"
qualifiedName: "@langchain/react/UseChannelEffectOptions/replay"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/projections/channel.ts#L34"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# replay

所属类型：[`UseChannelEffectOptions`](https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions#member-replay-4)。

控制订阅是否接收重放的历史事件。底层通道投影的默认值是 `true`，但 React 的 `useChannelEffect` 为避免重复上报日志或埋点，默认将它设为 `false`，仅接收实时事件。明确需要历史事件时请传入 `replay: true`。

## 签名 {#signature}

```javascript
replay: boolean
```

此属性在固定版本中为可选；上方生成的签名省略了可选标记。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/projections/channel.ts#L34)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
