---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/prompt_values/StringPromptValue/to_messages"
title: "to_messages"
qualifiedName: "langchain_core.prompt_values.StringPromptValue.to_messages"
descriptionZh: "将文本提示包装成一条用户消息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompt_values.py#L75"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将文本提示包装成一条用户消息。

`text` 作为 [`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage) 的 `content` 字段。

## 签名 {#signature}

~~~python
def to_messages(self) -> list[BaseMessage]:
~~~

## 返回值 {#returns}

`list[BaseMessage]`：仅含这条用户消息的列表。
