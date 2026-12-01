---
title: "useMessageMetadata"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/useMessageMetadata"
descriptionZh: "读取指定消息的元数据，获取分叉或编辑所需的父检查点。"
status: "translated"
qualifiedName: "@langchain/react/useMessageMetadata"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L541"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# useMessageMetadata

> `@langchain/react`

读取指定消息 ID 的元数据。目前公开的是 `parentCheckpointId`，即首次看到该消息时所在的检查点。此 Hook 适用于分叉和编辑流程：

```tsx
const { parentCheckpointId } = useMessageMetadata(stream, msg.id) ?? {};
if (parentCheckpointId) {
  await stream.submit(input, { forkFrom: parentCheckpointId });
}
```

如果还不知道该 ID，就返回 `undefined`。例如，服务端尚未为该消息发出 `parent_checkpoint`，或消息仅通过 `messages` 频道的增量到达，而对应的 `values` 快照尚未到达。

## 相关指南 {#related-docs}

- [聊天分支](https://docs.langchain.com/oss/javascript/langchain/frontend/branching-chat)

## 签名 {#signature}

```javascript
useMessageMetadata(stream: AnyStream, messageId: string | undefined): MessageMetadata | undefined
```

## 参数 {#parameters}

### `stream` {#stream}

类型：`AnyStream`。必填。

### `messageId` {#messageId}

类型：`string | undefined`。必填。

## 返回值 {#returns}

`MessageMetadata | undefined`
