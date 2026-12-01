---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/chat_loaders/BaseChatLoader/lazy_load"
title: "lazy_load"
qualifiedName: "langchain_core.chat_loaders.BaseChatLoader.lazy_load"
descriptionZh: "按需加载聊天会话。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_loaders.py#L12"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按需加载聊天会话。

## 签名 {#signature}

~~~python
lazy_load(
    self,
) -> Iterator[ChatSession]
~~~

这是抽象方法，由具体的加载器实现。调用会返回一个迭代器，无须先把全部会话读入内存。

## 返回值 {#returns}

`Iterator[ChatSession]`：包含 [`ChatSession`](https://reference.langchain.com/python/langchain-core/chat_sessions/ChatSession) 的迭代器。
