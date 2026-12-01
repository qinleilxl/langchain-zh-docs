---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/aget_messages"
title: "aget_messages"
qualifiedName: "langchain_core.chat_history.BaseChatMessageHistory.aget_messages"
descriptionZh: "异步获取聊天消息列表。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_history.py#L112"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步获取聊天消息列表。

默认在执行器中读取同步的 `messages` 属性。读取可能涉及持久层 I/O；实现可覆盖此方法直接执行异步读取。

## 签名 {#signature}

~~~python
async def aget_messages(self) -> list[BaseMessage]:
    ...
~~~

## 返回值 {#returns}

`list[BaseMessage]`：历史记录中的消息。
