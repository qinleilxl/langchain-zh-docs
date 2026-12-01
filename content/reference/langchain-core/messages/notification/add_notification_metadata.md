---
source: https://reference.langchain.com/python/langchain-core/messages/notification/add_notification_metadata
title: add_notification_metadata
kind: function
descriptionZh: 返回 `message` 的副本，并将其标记为由智能体运行框架添加。
qualifiedName: langchain_core.messages.notification.add_notification_metadata
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/notification.py#L24
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回 `message` 的副本，并将其标记为由智能体运行框架添加。

用于用户没有亲自输入的用户消息，例如后台任务更新或对话摘要。它会设置 `additional_kwargs["lc_source"]`；指定 `data` 时也会设置 `additional_kwargs["lc_data"]`。现有的 `lc_source` 和 `lc_data` 会先被移除。LangChain 的聊天模型集成不会把这些键发送给模型。

此操作不会更改消息内容。需要模型读取的内容由调用方编写。

任何能向线程发送输入的人都可以设置这些键。不要据此判断消息是否可信。

`merge_message_runs` 和消息分块的加法运算会将通知与相邻的用户消息合并。合并后的消息保留元数据，并拼接 `lc_source`。

**自 `langchain-core` 1.7.2 起提供**

## 签名 {#signature}

```python
def add_notification_metadata(
    message: HumanMessage,
    *,
    source: str,
    data: dict[str, Any] | None=None,
) -> HumanMessage: ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.messages import HumanMessage, add_notification_metadata

message = add_notification_metadata(
    HumanMessage("Background task t_42 finished."),
    source="async_subagent",
    data={"task_id": "t_42", "status": "success"},
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="message"></span>`message` | `HumanMessage` | 是 | 要标记的消息。 |
| <span id="source"></span>`source` | `str` | 是 | 添加此消息的功能。 |
| <span id="data"></span>`data` | `dict[str, Any] \| None` | 否 | 该功能附带的字段，必须可以序列化为 JSON。 默认值：`None`。 |

## 返回值 {#returns}

`HumanMessage`

`message` 的浅拷贝，保留相同的 `id`。
