---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/chat_sessions/ChatSession"
title: "ChatSession"
qualifiedName: "langchain_core.chat_sessions.ChatSession"
descriptionZh: "表示一次对话、一个聊天频道或其他一组相关消息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_sessions.py#L9"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

表示一次对话、一个聊天频道或其他一组相关消息。

## 签名 {#signature}

~~~python
class ChatSession(TypedDict, total=False):
    messages: Sequence[BaseMessage]
    functions: Sequence[dict[str, Any]]
~~~

`ChatSession` 是使用 `total=False` 定义的 `TypedDict`，两个键都可省略。传值时，请使用对应字段的类型。

## 字段 {#attributes}

- [`messages`](https://reference.langchain.com/python/langchain-core/chat_sessions/ChatSession/messages)（`Sequence[BaseMessage]`）：从来源加载的 LangChain 聊天消息序列。
- [`functions`](https://reference.langchain.com/python/langchain-core/chat_sessions/ChatSession/functions)（`Sequence[dict[str, Any]]`）：这些消息所用的函数调用规范序列。
