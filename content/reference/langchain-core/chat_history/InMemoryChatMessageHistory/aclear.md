---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/chat_history/InMemoryChatMessageHistory/aclear"
title: "aclear"
qualifiedName: "langchain_core.chat_history.InMemoryChatMessageHistory.aclear"
descriptionZh: "异步清空内存中的聊天历史记录。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_history.py#L265"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步清空内存中的聊天历史记录。

直接调用同步的 `clear()`，把 `messages` 替换为新的空列表，无需执行器。

## 签名 {#signature}

~~~python
async def aclear(self) -> None:
    ...
~~~

## 返回值 {#returns}

`None`。
