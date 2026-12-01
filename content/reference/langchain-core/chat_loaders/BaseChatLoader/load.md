---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/chat_loaders/BaseChatLoader/load"
title: "load"
qualifiedName: "langchain_core.chat_loaders.BaseChatLoader.load"
descriptionZh: "一次性把所有聊天会话加载到内存中。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_loaders.py#L20"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

一次性把所有聊天会话加载到内存中。

## 签名 {#signature}

~~~python
load(
    self,
) -> list[ChatSession]
~~~

默认实现会遍历 [`lazy_load`](https://reference.langchain.com/python/langchain-core/chat_loaders/BaseChatLoader/lazy_load) 返回的迭代器，并将结果收集到列表中。

## 返回值 {#returns}

`list[ChatSession]`：包含所有已加载 [`ChatSession`](https://reference.langchain.com/python/langchain-core/chat_sessions/ChatSession) 的列表。
