---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/chat_sessions/ChatSession/functions"
title: "functions"
qualifiedName: "langchain_core.chat_sessions.ChatSession.functions"
descriptionZh: "聊天消息所用的函数调用规范序列。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_sessions.py#L18"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

聊天消息所用的函数调用规范序列。

## 签名 {#signature}

~~~python
functions: Sequence[dict[str, Any]]
~~~

这是 [`ChatSession`](https://reference.langchain.com/python/langchain-core/chat_sessions/ChatSession) 的可选键。序列中的每个字典表示一项函数调用规范。
