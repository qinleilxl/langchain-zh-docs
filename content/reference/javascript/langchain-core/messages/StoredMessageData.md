---
title: StoredMessageData
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/StoredMessageData
descriptionZh: 定义序列化消息中保存的内容、身份和元数据字段。
status: translated
qualifiedName: "@langchain/core/messages/StoredMessageData"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L23
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# StoredMessageData

> `@langchain/core/messages` 接口。自 v1.4 起提供。

定义序列化消息中保存的内容、身份和元数据字段。

此结构是 [`StoredMessage`](https://reference.langchain.com/javascript/langchain-core/messages/StoredMessage) 的 `data` 部分。`role`、`name` 和 `tool_call_id` 的声明允许值为 `undefined`，但没有将键标记为可选。

## 签名 {#signature}

```typescript
export interface StoredMessageData {
  content: string;
  role: string | undefined;
  name: string | undefined;
  tool_call_id: string | undefined;
  additional_kwargs?: Record<string, any>;
  response_metadata?: Record<string, any>;
  id?: string;
}
```

## 属性 {#properties}

### `additional_kwargs` {#member-additional_kwargs-0}

类型：`Record<string, any>`。可选。额外的消息字段。

### `content` {#member-content-1}

类型：`string`。必填。此接口所声明的已存储内容为字符串。

### `id` {#member-id-2}

类型：`string`。可选。消息的唯一标识符。

### `name` {#member-name-3}

类型：`string | undefined`。消息参与者的名称；未设置时可以为 `undefined`。

### `response_metadata` {#member-response_metadata-4}

类型：`Record<string, any>`。可选。响应元数据，如响应头、对数概率、token 数量或模型名称。

### `role` {#member-role-5}

类型：`string | undefined`。消息的角色；未设置时可以为 `undefined`。

### `tool_call_id` {#member-tool_call_id-6}

类型：`string | undefined`。关联的工具调用 ID；无关联调用时可以为 `undefined`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L23)
