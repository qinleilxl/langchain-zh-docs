---
title: "parentCheckpointId"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/MessageMetadata/parentCheckpointId"
descriptionZh: "观察到这条消息时，它的父状态所在的检查点 ID。"
status: "translated"
qualifiedName: "@langchain/react/MessageMetadata/parentCheckpointId"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/message-metadata-tracker.ts#L83"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# parentCheckpointId

所属类型：[`MessageMetadata`](https://reference.langchain.com/javascript/langchain-react/MessageMetadata#member-parentCheckpointId-1)。

观察到这条消息时，它的父状态所在的检查点 ID。编辑消息或分叉时，可将其作为 `submit(input, { forkFrom: checkpointId })` 的起点。若未收到成对的检查点消息，例如上游过滤掉了这些消息，则为 `undefined`。

## 签名 {#signature}

```javascript
parentCheckpointId: string | undefined
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/message-metadata-tracker.ts#L83)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
