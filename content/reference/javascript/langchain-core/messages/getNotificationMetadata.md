---
title: getNotificationMetadata
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/getNotificationMetadata
descriptionZh: 读取智能体运行框架写入的通知元数据。
status: translated
qualifiedName: "@langchain/core/messages/getNotificationMetadata"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/notification.ts#L74
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# getNotificationMetadata

从 `additional_kwargs.lc_source` 和 `additional_kwargs.lc_data` 读取通知来源及附带字段。元数据由调用方提供，不能作为判断消息是否可信的依据。

## 签名 {#signature}

```typescript
getNotificationMetadata(message: BaseMessage): NotificationMetadata | undefined
```

## 参数 {#parameters}

### `message` {#message}

类型：`BaseMessage`。必填。要读取的消息。

## 返回值 {#returns}

`NotificationMetadata | undefined`。如果 `lc_source` 不是字符串，则返回 `undefined`。有有效来源时，`data` 仅在 `lc_data` 是不是 null、也不是数组的对象时出现，并返回该对象的浅拷贝。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/notification.ts#L74)
