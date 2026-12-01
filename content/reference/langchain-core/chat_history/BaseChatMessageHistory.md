---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory"
title: "BaseChatMessageHistory"
qualifiedName: "langchain_core.chat_history.BaseChatMessageHistory"
descriptionZh: "聊天消息历史记录的抽象基类。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_history.py#L23"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于存储聊天消息历史记录的抽象基类。使用具体实现时，批量更新应优先使用 `add_messages()`，而不是重复调用 `add_message()`、`add_user_message()` 或 `add_ai_message()`。这样可以减少与持久层之间的往返。

实现方可按需要覆盖以下接口：

- 同步批量写入：`add_messages()`；异步批量写入：`aadd_messages()`。
- 同步读取：`messages`；异步读取：`aget_messages()`。
- 同步清空：`clear()`；异步清空：`aclear()`。

为兼容只实现 `add_message()` 的旧实现，默认的 `add_messages()` 逐条调用 `add_message()`。默认的异步方法通过执行器调用对应的同步操作；支持原生异步的实现可以覆盖这些方法。

## 弃用 {#deprecated}

自 1.6.4 起弃用，将在 2.0.0 移除。推荐替代方案见[短期记忆文档](https://docs.langchain.com/oss/python/langchain/short-term-memory)。

## 签名 {#signature}

~~~python
BaseChatMessageHistory(*args: Any, **kwargs: Any)
~~~

## 示例 {#example}

该示例演示如何用文件保存一个会话的消息。上游片段为类定义，独立运行时还需导入 `BaseChatMessageHistory`、`BaseMessage` 和 `Sequence`，并为实例提供 `storage_path` 与 `session_id`。

~~~python
import json
import os
from langchain_core.messages import messages_from_dict, message_to_dict

class FileChatMessageHistory(BaseChatMessageHistory):
    storage_path: str
    session_id: str

    @property
    def messages(self) -> list[BaseMessage]:
        try:
            with open(
                os.path.join(self.storage_path, self.session_id),
                "r",
                encoding="utf-8",
            ) as f:
                messages_data = json.load(f)
            return messages_from_dict(messages_data)
        except FileNotFoundError:
            return []

    def add_messages(self, messages: Sequence[BaseMessage]) -> None:
        all_messages = list(self.messages)  # Existing messages
        all_messages.extend(messages)  # Add new messages

        serialized = [message_to_dict(message) for message in all_messages]
        file_path = os.path.join(self.storage_path, self.session_id)
        os.makedirs(os.path.dirname(file_path), exist_ok=True)
        with open(file_path, "w", encoding="utf-8") as f:
            json.dump(serialized, f)

    def clear(self) -> None:
        file_path = os.path.join(self.storage_path, self.session_id)
        os.makedirs(os.path.dirname(file_path), exist_ok=True)
        with open(file_path, "w", encoding="utf-8") as f:
            json.dump([], f)
~~~

## 继承关系 {#extends}

- `abc.ABC`

## 构造方法 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(self, *args: Any, **kwargs: Any) -> None:
    ...
~~~

构造方法调用 `super().__init__(*args, **kwargs)`，以便在多重继承中继续执行初始化。

## 属性 {#properties}

- <span id="member-messages-0"></span>[`messages`](https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/messages)：返回聊天消息列表的属性或特性。

## 方法 {#methods}

- <span id="member-aget_messages-0"></span>[`aget_messages()`](https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/aget_messages)：异步获取聊天消息列表。
- <span id="member-add_user_message-1"></span>[`add_user_message()`](https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/add_user_message)：向历史记录添加一条用户消息。
- <span id="member-add_ai_message-2"></span>[`add_ai_message()`](https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/add_ai_message)：向历史记录添加一条 AI 消息。
- <span id="member-add_message-3"></span>[`add_message()`](https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/add_message)：向历史记录添加一条消息。
- <span id="member-add_messages-4"></span>[`add_messages()`](https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/add_messages)：批量添加聊天消息。
- <span id="member-aadd_messages-5"></span>[`aadd_messages()`](https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/aadd_messages)：异步批量添加聊天消息。
- <span id="member-clear-6"></span>[`clear()`](https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/clear)：清空聊天历史记录。
- <span id="member-aclear-7"></span>[`aclear()`](https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/aclear)：异步清空聊天历史记录。
