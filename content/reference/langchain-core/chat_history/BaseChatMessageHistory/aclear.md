---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/aclear"
title: "aclear"
qualifiedName: "langchain_core.chat_history.BaseChatMessageHistory.aclear"
descriptionZh: "异步清空聊天历史记录。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_history.py#L206"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步清空聊天历史记录。

默认在执行器中调用同步的 `clear()`。支持原生异步清理的实现可以覆盖此方法。

## 签名 {#signature}

~~~python
async def aclear(self) -> None:
    ...
~~~

## 返回值 {#returns}

`None`。
