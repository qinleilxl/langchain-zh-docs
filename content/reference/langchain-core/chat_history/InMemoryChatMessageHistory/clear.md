---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/chat_history/InMemoryChatMessageHistory/clear"
title: "clear"
qualifiedName: "langchain_core.chat_history.InMemoryChatMessageHistory.clear"
descriptionZh: "清空内存中的聊天历史记录。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_history.py#L261"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

清空内存中的聊天历史记录。

把 `messages` 替换为一个新的空列表。此前取得的旧列表不会被原地清空。

## 签名 {#signature}

~~~python
def clear(self) -> None:
    ...
~~~

## 返回值 {#returns}

`None`。
