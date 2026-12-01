---
title: MessageMetadata
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/MessageMetadata
descriptionZh: 按消息 ID 记录的元数据，通过 useMessageMetadata(stream, messageId) 提供给应用。
status: translated
qualifiedName: @langchain/vue/MessageMetadata
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/message-metadata-tracker.ts#L73
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# MessageMetadata

> `@langchain/vue` 接口

按消息 ID 记录的元数据，通过 `useMessageMetadata(stream, messageId)` 提供给应用。

## 签名 {#signature}

```javascript
interface MessageMetadata
```

## 属性 {#properties}

### `optimisticStatus` {#member-optimisticStatus-0}

`readonly optimisticStatus?: OptimisticStatus`

通过乐观 `submit()` 在本地应用的消息才会有此生命周期状态。普通服务器消息为 `undefined`。参见 `OptimisticStatus`。

### `parentCheckpointId` {#member-parentCheckpointId-1}

`readonly parentCheckpointId: string | undefined`

观察到此消息时，其父级所在的检查点 ID。可用于分叉或编辑流程，例如 `submit(input, { forkFrom: checkpointId })`。若当时没有匹配的检查点封装，例如当时尚不支持检查点，或调用方上游移除了它，则为 `undefined`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/message-metadata-tracker.ts#L73)。
