---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/messages"
title: "messages"
qualifiedName: "langchain_core.chat_history.BaseChatMessageHistory.messages"
descriptionZh: "返回聊天消息列表的属性或特性。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_history.py#L101"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

实现必须提供可读取的消息列表；可以使用普通属性，也可以通过 `@property` 读取持久层。读取消息有时涉及 I/O，可能产生延迟。默认的 `aget_messages()` 会通过执行器读取该属性。

## 签名 {#signature}

~~~python
messages: list[BaseMessage]
~~~
