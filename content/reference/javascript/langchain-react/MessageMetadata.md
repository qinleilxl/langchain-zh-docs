---
title: MessageMetadata
kind: interface
source: https://reference.langchain.com/javascript/langchain-react/MessageMetadata
descriptionZh: 读取消息的父检查点与乐观更新状态。
status: translated
qualifiedName: @langchain/react/MessageMetadata
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/message-metadata-tracker.ts#L73
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE
---

# MessageMetadata

> `@langchain/react`

以消息 ID 为键跟踪的元数据。应用可通过 [`useMessageMetadata(stream, messageId)`](https://reference.langchain.com/javascript/langchain-react/useMessageMetadata) 读取。

## 签名 {#signature}

```javascript
interface MessageMetadata
```

## 属性 {#properties}

- <span id="member-optimisticStatus-0"></span>`optimisticStatus?: OptimisticStatus`：只有 `submit()` 以乐观方式在本地应用的消息才有此状态。普通服务端消息没有该值。
- <span id="member-parentCheckpointId-1"></span>`parentCheckpointId: string | undefined`：观察到这条消息时其父状态所在的检查点 ID。编辑或分叉时可以传给 `submit(input, { forkFrom: checkpointId })`。如果当时没有配对的检查点事件，该值为 `undefined`。
