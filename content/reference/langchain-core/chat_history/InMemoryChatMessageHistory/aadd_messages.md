---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/chat_history/InMemoryChatMessageHistory/aadd_messages"
title: "aadd_messages"
qualifiedName: "langchain_core.chat_history.InMemoryChatMessageHistory.aadd_messages"
descriptionZh: "异步批量添加内存中的聊天消息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_history.py#L253"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步批量添加内存中的聊天消息。

直接调用继承的同步 `add_messages()`，按输入顺序逐条追加到内存列表，无需执行器。

## 签名 {#signature}

~~~python
async def aadd_messages(self, messages: Sequence[BaseMessage]) -> None:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="messages"></span>`messages` | `Sequence[BaseMessage]` | 是 | 按顺序写入的一组 `BaseMessage` 对象。 |

## 返回值 {#returns}

`None`。
