---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValue/to_string"
title: "to_string"
qualifiedName: "langchain_core.prompt_values.ChatPromptValue.to_string"
descriptionZh: "将聊天提示转换为字符串。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompt_values.py#L89"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将聊天提示转换为字符串。

调用 [`get_buffer_string`](https://reference.langchain.com/python/langchain-core/messages/utils/get_buffer_string)，将消息按顺序转换为带角色前缀的文本，再拼接成一个字符串。

## 签名 {#signature}

~~~python
def to_string(self) -> str:
~~~

## 返回值 {#returns}

`str`：拼接后的聊天提示。
