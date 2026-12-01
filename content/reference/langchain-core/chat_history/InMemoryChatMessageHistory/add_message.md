---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/chat_history/InMemoryChatMessageHistory/add_message"
title: "add_message"
qualifiedName: "langchain_core.chat_history.InMemoryChatMessageHistory.add_message"
descriptionZh: "向内存中的历史记录追加一条消息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_history.py#L245"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

向内存中的历史记录追加一条消息。

调用 `self.messages.append(message)`，在当前列表末尾加入给定的消息对象。

## 签名 {#signature}

~~~python
def add_message(self, message: BaseMessage) -> None:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="message"></span>`message` | `BaseMessage` | 是 | 要保存的 `BaseMessage` 对象。 |

## 返回值 {#returns}

`None`。
