---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/add_message"
title: "add_message"
qualifiedName: "langchain_core.chat_history.BaseChatMessageHistory.add_message"
descriptionZh: "向历史记录添加一条消息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_history.py#L161"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

向历史记录添加一条消息。

如果子类覆盖了 `add_messages()`，默认实现会把该消息放进一个单元素列表，再交给该方法。子类也可以直接覆盖 `add_message()`。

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

## 异常 {#raises}

`NotImplementedError`：使用基类的单条写入方法时，具体实现没有覆盖批量写入方法。
