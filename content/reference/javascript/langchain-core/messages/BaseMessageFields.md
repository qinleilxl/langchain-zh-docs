---
title: BaseMessageFields
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageFields
descriptionZh: 定义构造基础消息时可传入的通用字段。
status: translated
qualifiedName: "@langchain/core/messages/BaseMessageFields"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L69
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# BaseMessageFields

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

定义构造基础消息时可传入的通用字段。

从 [`Message`](https://reference.langchain.com/javascript/langchain-core/messages/Message) 复用可选的 `id` 和 `name`。可用 `TStructure` 和 `TRole` 指定结构与角色，进而推导原始内容及响应元数据的类型。

## 签名 {#signature}

```typescript
export type BaseMessageFields<
  TStructure extends MessageStructure = MessageStructure,
  TRole extends MessageType = MessageType,
> = Pick<Message, "id" | "name"> & {
  content?: $InferMessageContent<TStructure, TRole>;
  contentBlocks?: Array<ContentBlock.Standard>;
  additional_kwargs?: {
    function_call?: FunctionCall;
    tool_calls?: OpenAIToolCall[];
    [key: string]: unknown;
  };
  response_metadata?: Partial<$InferResponseMetadata<TStructure, TRole>>;
};
```

## 属性 {#properties}

### `contentBlocks` {#field-contentBlocks}

类型：`Array<ContentBlock.Standard>`。可选。标准内容块。未提供 `content` 时，构造基础消息会采用这里的内容，并将默认的 `response_metadata.output_version` 设为 `"v1"`。

### `id` {#field-id}

类型：`string`。可选。消息的唯一标识符。

### `name` {#field-name}

类型：`string`。可选。消息参与者的名称。多智能体系统可用它标识消息来自哪个智能体；一些模型提供商（如 [OpenAI Chat Completions API](https://platform.openai.com/docs/api-reference/chat/create)）也用它来区分同一角色下的不同参与者。

### `content` {#field-content}

类型：`$InferMessageContent<TStructure, TRole>`。可选。原始消息内容。若同时给出 `content` 和 `contentBlocks`，以 `content` 为准。

### `response_metadata` {#field-response_metadata}

类型：`Partial<$InferResponseMetadata<TStructure, TRole>>`。可选。当前消息的响应元数据，允许只提供部分字段。

### `additional_kwargs` {#field-additional_kwargs}

类型：`BaseMessageFields<TStructure, TRole>["additional_kwargs"]`。可选，已弃用。旧版工具调用可能存放在 `function_call` 和 `tool_calls` 中，新的 AI 消息应使用顶层 `AIMessage.tool_calls`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L69)
