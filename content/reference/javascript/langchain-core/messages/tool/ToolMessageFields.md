---
title: ToolMessageFields
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessageFields
descriptionZh: 定义创建工具消息时可传入的工具调用 ID、结果及附加信息。
status: translated
qualifiedName: "@langchain/core/messages/tool/ToolMessageFields"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L13
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# ToolMessageFields

> `@langchain/core/messages` 接口。自 v1.4 起提供。

定义创建工具消息时可传入的工具调用 ID、结果及附加信息。

继承自 [`BaseMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageFields)，将消息角色固定为 `"tool"`。通过 `tool_call_id` 将 [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessage) 与发起它的工具调用一一对应。

## 签名 {#signature}

```typescript
export interface ToolMessageFields<
  TStructure extends MessageStructure = MessageStructure,
> extends BaseMessageFields<TStructure, "tool"> {
  artifact?: any;
  tool_call_id: string;
  status?: "success" | "error";
  metadata?: Record<string, unknown>;
}
```

## 属性 {#properties}

### `content` {#member-content-1}

类型：`$InferMessageContent<TStructure, "tool">`。可选。原始消息内容，具体形式取决于消息结构定义的角色和输出版本。若同时给出 `content` 和 `contentBlocks`，以 `content` 为准。

### `contentBlocks` {#member-contentBlocks-2}

类型：`Array<ContentBlock.Standard>`。可选。标准内容块。未提供 `content` 时，构造基础消息会采用这里的内容，并将默认的 `response_metadata.output_version` 设为 `"v1"`。

### `id` {#member-id-3}

类型：`string`。可选。消息的唯一标识符。

### `name` {#member-name-5}

类型：`string`。可选。消息参与者的名称。多智能体系统可用它标识消息来自哪个智能体；一些模型提供商（如 [OpenAI Chat Completions API](https://platform.openai.com/docs/api-reference/chat/create)）也用它来区分同一角色下的不同参与者。

### `response_metadata` {#member-response_metadata-6}

类型：`Partial<$InferResponseMetadata<TStructure, "tool">>`。可选。与该消息关联的元数据；例如 AI 响应可包含提供商和模型名称。

### `additional_kwargs` {#member-additional_kwargs-9}

类型：`BaseMessageFields<TStructure>["additional_kwargs"]`。可选，已弃用。旧集成可能在此存放 `function_call`、`tool_calls` 或其他额外数据；AI 消息的工具调用请使用顶层 `AIMessage.tool_calls`。

### `artifact` {#member-artifact-0}

类型：`any`。可选。工具执行后产生、无需发送给模型的原始结果。仅当它与消息内容不同时设置，例如把摘要放进 `content`，同时在 `artifact` 保留其他代码要用的完整结果。

### `metadata` {#member-metadata-4}

类型：`Record<string, unknown>`。可选。附加在工具消息上的元数据，与继承的 `response_metadata` 分开。

### `status` {#member-status-7}

类型：`"success" | "error"`。可选。工具调用的执行状态。

### `tool_call_id` {#member-tool_call_id-8}

类型：`string`。必填。要关联的工具调用 ID。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L13)
