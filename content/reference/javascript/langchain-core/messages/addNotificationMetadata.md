---
title: addNotificationMetadata
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/addNotificationMetadata
descriptionZh: 标记由智能体运行框架添加的用户消息。
status: translated
qualifiedName: "@langchain/core/messages/addNotificationMetadata"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/notification.ts#L44
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# addNotificationMetadata

用于标记并非用户亲自输入的 `HumanMessage`，例如后台任务的进度更新或对话摘要。它会在 `additional_kwargs` 中替换旧的 `lc_source`，删除旧的 `lc_data`，并在提供新 `data` 时写入新值。LangChain 的聊天模型集成不会把这些字段发给模型。

这个函数不会编辑消息内容。如果某些信息需要让模型读到，请直接写在消息内容里。任何有权限向会话发送输入的人都可以设置这些字段，不能用它们判断消息是否可信。

`mergeMessageRuns` 和消息片段的 `concat()` 方法可能把通知与相邻的用户消息合并。合并后会保留通知元数据，也可能把多个 `lc_source` 字符串拼在一起。

## 签名 {#signature}

```typescript
addNotificationMetadata(message: HumanMessage, metadata: NotificationMetadata): HumanMessage
```

## 参数 {#parameters}

### `message` {#message}

类型：`HumanMessage`。必填。要标记的消息。

### `metadata` {#metadata}

类型：`NotificationMetadata`。必填。标明哪个功能添加了消息，以及该功能附带的字段。`data` 必须能序列化为 JSON。

## 返回值 {#returns}

`HumanMessage`。返回带有新元数据的消息浅拷贝，保留原 ID。

## 示例 {#examples}

```typescript
import { HumanMessage, addNotificationMetadata } from "@langchain/core/messages";

const message = addNotificationMetadata(
  new HumanMessage("Background task t_42 finished."),
  { source: "async_subagent", data: { task_id: "t_42", status: "success" } }
);
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/notification.ts#L44)
