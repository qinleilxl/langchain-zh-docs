---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/chat_loaders/BaseChatLoader"
title: "BaseChatLoader"
qualifiedName: "langchain_core.chat_loaders.BaseChatLoader"
descriptionZh: "聊天记录加载器的抽象基类。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_loaders.py#L9"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

聊天记录加载器的抽象基类。

## 签名 {#signature}

~~~python
BaseChatLoader()
~~~

继承自 `ABC`。子类必须实现 [`lazy_load`](https://reference.langchain.com/python/langchain-core/chat_loaders/BaseChatLoader/lazy_load)，以便逐个产出 [`ChatSession`](https://reference.langchain.com/python/langchain-core/chat_sessions/ChatSession)。调用 [`load`](https://reference.langchain.com/python/langchain-core/chat_loaders/BaseChatLoader/load) 则会一次性得到所有会话。
