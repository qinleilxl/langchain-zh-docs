---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/add_user_message"
title: "add_user_message"
qualifiedName: "langchain_core.chat_history.BaseChatMessageHistory.add_user_message"
descriptionZh: "向历史记录添加一条用户消息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_history.py#L125"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

向历史记录添加一条用户消息。

如果传入 `HumanMessage`，会原样交给 `add_message()`；如果传入字符串，则先以它为 `content` 构造 `HumanMessage`。这是便捷方法，将来可能被弃用。写入多条消息时，请优先使用 `add_messages()`，以减少与持久层之间的往返。

## 签名 {#signature}

~~~python
def add_user_message(self, message: HumanMessage | str) -> None:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="message"></span>`message` | `HumanMessage \| str` | 是 | 添加到历史记录的 `HumanMessage` 或用户文本。 |

## 返回值 {#returns}

`None`。
