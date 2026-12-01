---
title: NotificationMetadata
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/NotificationMetadata
descriptionZh: 记录哪项功能添加了消息，以及该功能附带的数据。
status: translated
qualifiedName: "@langchain/core/messages/NotificationMetadata"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/notification.ts#L5
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# NotificationMetadata

> `@langchain/core/messages` 接口。自 v1.4 起提供。

记录哪项功能添加了消息，以及该功能附带的数据。

用 [`addNotificationMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/addNotificationMetadata) 为非用户亲自输入的用户消息添加通知元数据，用 [`getNotificationMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/getNotificationMetadata) 读取。它用于标识来源，不应用于判断消息是否可信。

## 签名 {#signature}

```typescript
export interface NotificationMetadata {
  source: string;
  data?: Record<string, unknown>;
}
```

## 属性 {#properties}

### `data` {#member-data-0}

类型：`Record<string, unknown>`。可选。由来源功能定义的字段；传给添加函数时必须可以序列化为 JSON。

### `source` {#member-source-1}

类型：`string`。必填。添加此消息的功能标识，例如 `"async_subagent"`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/notification.ts#L5)
