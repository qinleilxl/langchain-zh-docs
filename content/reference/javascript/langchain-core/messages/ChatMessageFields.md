---
title: ChatMessageFields
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/ChatMessageFields
descriptionZh: 定义带有自定义角色的聊天消息所需的字段。
status: translated
qualifiedName: "@langchain/core/messages/ChatMessageFields"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/chat.ts#L11
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# ChatMessageFields

> `@langchain/core/messages` 接口。自 v1.4 起提供。

定义带有自定义角色的聊天消息所需的字段。

继承自 [`BaseMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageFields)，将消息角色固定为 `"generic"`。使用必填的 `role` 来指定 [`ChatMessage`](https://reference.langchain.com/javascript/langchain-core/messages/ChatMessage) 或 [`ChatMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/ChatMessageChunk) 的实际聊天角色。

## 签名 {#signature}

```typescript
export interface ChatMessageFields<
  TStructure extends MessageStructure = MessageStructure,
> extends BaseMessageFields<TStructure, "generic"> {
  role: string;
}
```

## 属性 {#properties}

### `content` {#member-content-0}

类型：`$InferMessageContent<TStructure, "generic">`。可选。原始消息内容，具体形式取决于消息结构定义的角色和输出版本。若同时给出 `content` 和 `contentBlocks`，以 `content` 为准。

### `contentBlocks` {#member-contentBlocks-1}

类型：`Array<ContentBlock.Standard>`。可选。标准内容块。未提供 `content` 时，构造基础消息会采用这里的内容，并将默认的 `response_metadata.output_version` 设为 `"v1"`。

### `id` {#member-id-2}

类型：`string`。可选。消息的唯一标识符。

### `name` {#member-name-3}

类型：`string`。可选。消息参与者的名称。多智能体系统可用它标识消息来自哪个智能体；一些模型提供商（如 [OpenAI Chat Completions API](https://platform.openai.com/docs/api-reference/chat/create)）也用它来区分同一角色下的不同参与者。

### `response_metadata` {#member-response_metadata-4}

类型：`Partial<$InferResponseMetadata<TStructure, "generic">>`。可选。与该消息关联的元数据；例如 AI 响应可包含提供商和模型名称。

### `additional_kwargs` {#member-additional_kwargs-6}

类型：`BaseMessageFields<TStructure>["additional_kwargs"]`。可选，已弃用。旧集成可能在此存放 `function_call`、`tool_calls` 或其他额外数据；AI 消息的工具调用请使用顶层 `AIMessage.tool_calls`。

### `role` {#member-role-5}

类型：`string`。必填。聊天中的角色名称。消息实例的 `type` 仍是 `"generic"`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/chat.ts#L11)
