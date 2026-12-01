---
source: https://reference.langchain.com/python/langchain-core/messages/notification/get_notification_metadata
title: get_notification_metadata
kind: function
descriptionZh: 返回 `message` 的通知元数据。
qualifiedName: langchain_core.messages.notification.get_notification_metadata
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/notification.py#L72
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回 `message` 的通知元数据。

**自 `langchain-core` 1.7.2 起提供**

## 签名 {#signature}

```python
def get_notification_metadata(message: BaseMessage) -> NotificationMetadata | None: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="message"></span>`message` | `BaseMessage` | 是 | 要读取的消息。 |

## 返回值 {#returns}

`NotificationMetadata | None`

返回由 `add_notification_metadata` 设置的元数据；如果消息没有字符串类型的 `lc_source`，则返回 `None`。只有当 `lc_data` 是字典时才会复制到 `data`，否则省略 `data`。
