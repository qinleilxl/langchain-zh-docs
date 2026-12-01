---
title: "messages"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/messages"
descriptionZh: "根消息投影。"
status: "translated"
qualifiedName: "@langchain/react/UseStreamReturn/messages"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L117"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# messages

所属类型：[`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn#member-messages-8)。

根消息投影。它实时合并以下两个来源：

1. `messages` 通道的增量：运行时发出的词元级事件（`message-start`、`content-block-delta`、`message-finish`），用于逐词元更新界面。
2. `values.messages` 快照：提供权威的消息顺序，并包含智能体不经词元流输出的消息，例如用户消息、工具结果和子智能体回显。

如果后端只发送 `values` 事件，没有 `messages` 通道，每次更新时会呈现完整消息，而不是逐词元显示。React 会按收到的数据渲染。这个字段等价于不指定目标的 `useMessages(stream)`。

## 签名 {#signature}

```javascript
messages: BaseMessage<MessageStructure<MessageToolSet>, MessageType>[]
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L117)。
