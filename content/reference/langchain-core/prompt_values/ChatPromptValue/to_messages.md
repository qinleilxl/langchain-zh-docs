---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValue/to_messages"
title: "to_messages"
qualifiedName: "langchain_core.prompt_values.ChatPromptValue.to_messages"
descriptionZh: "以列表形式返回聊天提示中的消息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompt_values.py#L93"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

以列表形式返回聊天提示中的消息。

返回 `list(self.messages)`，保持顺序；新列表中的消息仍然是原来的消息对象。

## 签名 {#signature}

~~~python
def to_messages(self) -> list[BaseMessage]:
~~~

## 返回值 {#returns}

`list[BaseMessage]`：包含原消息的新列表。
