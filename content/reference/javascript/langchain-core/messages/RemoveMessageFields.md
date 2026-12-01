---
title: RemoveMessageFields
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/RemoveMessageFields
descriptionZh: 定义删除消息标记所需的字段，其中 ID 指向要删除的消息。
status: translated
qualifiedName: "@langchain/core/messages/RemoveMessageFields"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/modifier.ts#L3
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# RemoveMessageFields

> `@langchain/core/messages` 接口。自 v1.4 起提供。

定义删除消息标记所需的字段，其中 ID 指向要删除的消息。

供 [`RemoveMessage`](https://reference.langchain.com/javascript/langchain-core/messages/RemoveMessage) 构造函数使用。与 [`BaseMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageFields) 相比，该接口省略了 `content`，并将 `id` 改为必填。

## 签名 {#signature}

```typescript
export interface RemoveMessageFields extends Omit<
  BaseMessageFields,
  "content"
> {
  id: string;
}
```

## 属性 {#properties}

### `contentBlocks` {#member-contentBlocks-0}

类型：`Array<ContentBlock.Standard>`。此可选字段来自基础类型；`RemoveMessage` 的构造函数会将消息内容固定为空数组。

### `id` {#member-id-1}

类型：`string`。必填。要删除的消息的 ID。

### `name` {#member-name-2}

类型：`string`。可选。消息参与者的名称。多智能体系统可用它标识消息来自哪个智能体；一些模型提供商（如 [OpenAI Chat Completions API](https://platform.openai.com/docs/api-reference/chat/create)）也用它来区分同一角色下的不同参与者。

### `response_metadata` {#member-response_metadata-3}

类型：`BaseMessageFields["response_metadata"]`。可选。继承的响应元数据字段。

### `additional_kwargs` {#member-additional_kwargs-4}

类型：`BaseMessageFields["additional_kwargs"]`。可选，已弃用。继承的旧版扩展字段。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/modifier.ts#L3)
