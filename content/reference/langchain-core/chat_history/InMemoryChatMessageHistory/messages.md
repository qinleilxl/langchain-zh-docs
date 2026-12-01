---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/chat_history/InMemoryChatMessageHistory/messages"
title: "messages"
qualifiedName: "langchain_core.chat_history.InMemoryChatMessageHistory.messages"
descriptionZh: "保存在内存中的聊天消息列表。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_history.py#L229"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

当前实例的消息列表。省略该字段时，`Field(default_factory=list)` 为每个实例单独创建空列表。追加操作修改当前列表，清空操作则替换整个列表。

## 签名 {#signature}

~~~python
messages: list[BaseMessage] = Field(default_factory=list)
~~~
