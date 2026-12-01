---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/clear"
title: "clear"
qualifiedName: "langchain_core.chat_history.BaseChatMessageHistory.clear"
descriptionZh: "清空聊天历史记录。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_history.py#L202"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

清空聊天历史记录。

这是抽象方法，子类需要实现清空消息存储的操作。

## 签名 {#signature}

~~~python
def clear(self) -> None:
    ...
~~~

## 返回值 {#returns}

`None`。
