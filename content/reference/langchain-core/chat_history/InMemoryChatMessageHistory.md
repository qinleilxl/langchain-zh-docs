---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/chat_history/InMemoryChatMessageHistory"
title: "InMemoryChatMessageHistory"
qualifiedName: "langchain_core.chat_history.InMemoryChatMessageHistory"
descriptionZh: "将聊天消息保存在内存列表中。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_history.py#L215"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

使用列表将聊天消息保存在内存中。每个新实例默认获得一个独立的空列表；也可以在构造时传入初始消息。该实现不会将消息写入持久层。

## 弃用 {#deprecated}

自 1.6.4 起弃用，将在 2.0.0 移除。推荐替代方案见[短期记忆文档](https://docs.langchain.com/oss/python/langchain/short-term-memory)。

## 签名 {#signature}

~~~text
InMemoryChatMessageHistory(*args: Any, messages: list[BaseMessage] = <factory>) -> None
~~~

`messages` 是仅限关键字传入的 Pydantic 模型字段；签名中的 `<factory>` 表示省略该参数时会调用 `list()` 创建空列表。公开签名中的 `*args` 继承自基类；Pydantic 初始化本身不接受位置参数，请按关键字传入初始消息。

## 继承关系 {#extends}

- [`BaseChatMessageHistory`](https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory)
- `pydantic.BaseModel`

## 属性 {#properties}

- <span id="member-messages-0"></span>[`messages`](https://reference.langchain.com/python/langchain-core/chat_history/InMemoryChatMessageHistory/messages)：保存在内存中的聊天消息列表。

## 方法 {#methods}

- <span id="member-aget_messages-0"></span>[`aget_messages()`](https://reference.langchain.com/python/langchain-core/chat_history/InMemoryChatMessageHistory/aget_messages)：异步获取内存中的聊天消息。
- <span id="member-add_message-1"></span>[`add_message()`](https://reference.langchain.com/python/langchain-core/chat_history/InMemoryChatMessageHistory/add_message)：向内存中的历史记录追加一条消息。
- <span id="member-aadd_messages-2"></span>[`aadd_messages()`](https://reference.langchain.com/python/langchain-core/chat_history/InMemoryChatMessageHistory/aadd_messages)：异步批量添加内存中的聊天消息。
- <span id="member-clear-3"></span>[`clear()`](https://reference.langchain.com/python/langchain-core/chat_history/InMemoryChatMessageHistory/clear)：清空内存中的聊天历史记录。
- <span id="member-aclear-4"></span>[`aclear()`](https://reference.langchain.com/python/langchain-core/chat_history/InMemoryChatMessageHistory/aclear)：异步清空内存中的聊天历史记录。

## 继承的方法 {#inherited}

- <span id="inherited-BaseChatMessageHistory-add_user_message-0"></span>[`add_user_message()`](https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/add_user_message)：向历史记录添加一条用户消息。
- <span id="inherited-BaseChatMessageHistory-add_ai_message-1"></span>[`add_ai_message()`](https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/add_ai_message)：向历史记录添加一条 AI 消息。
- <span id="inherited-BaseChatMessageHistory-add_messages-2"></span>[`add_messages()`](https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/add_messages)：批量添加聊天消息。

## 相关文档 {#related-docs}

- [使用 openCypher 的 Amazon Neptune 集成](https://docs.langchain.com/oss/python/integrations/graphs/amazon_neptune_open_cypher)
- [ChatNVIDIA 集成](https://docs.langchain.com/oss/python/integrations/chat/nvidia_ai_endpoints)
