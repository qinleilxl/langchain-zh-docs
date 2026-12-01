---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/chat_history/InMemoryChatMessageHistory/aget_messages"
title: "aget_messages"
qualifiedName: "langchain_core.chat_history.InMemoryChatMessageHistory.aget_messages"
descriptionZh: "异步获取内存中的聊天消息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_history.py#L232"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步获取内存中的聊天消息。

原样返回 `messages` 列表，不复制列表，也不访问持久层。

## 签名 {#signature}

~~~python
async def aget_messages(self) -> list[BaseMessage]:
    ...
~~~

## 返回值 {#returns}

`list[BaseMessage]`：实例当前的内存消息列表。
