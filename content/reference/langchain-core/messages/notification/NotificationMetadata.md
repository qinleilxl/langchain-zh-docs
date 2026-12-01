---
source: https://reference.langchain.com/python/langchain-core/messages/notification/NotificationMetadata
title: NotificationMetadata
kind: class
descriptionZh: 记录由哪个功能添加了消息，以及该功能附带的字段。
qualifiedName: langchain_core.messages.notification.NotificationMetadata
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/notification.py#L11
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

记录由哪个功能添加了消息，以及该功能附带的字段。

**自 `langchain-core` 1.7.2 起提供**

## 签名 {#signature}

```python
class NotificationMetadata(TypedDict):
    source: str
    data: NotRequired[dict[str, Any]]
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    source: str,
    data: NotRequired[dict[str, Any]],
)
```

| 名称 | 类型 |
| --- | --- |
| `source` | `str` |
| `data` | `NotRequired[dict[str, Any]]` |

## 属性 {#properties}

- <span id="member-source-0"></span>[`source: str`](https://reference.langchain.com/python/langchain-core/messages/notification/NotificationMetadata/source)
- <span id="member-data-1"></span>[`data: NotRequired[dict[str, Any]]`](https://reference.langchain.com/python/langchain-core/messages/notification/NotificationMetadata/data)
