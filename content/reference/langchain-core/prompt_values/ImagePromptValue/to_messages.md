---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/prompt_values/ImagePromptValue/to_messages"
title: "to_messages"
qualifiedName: "langchain_core.prompt_values.ImagePromptValue.to_messages"
descriptionZh: "将图像提示转换为消息列表。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompt_values.py#L147"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将图像提示转换为消息列表。

把完整的 `image_url` 字典作为一个内容项写入 [`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage)，保留其中的 `detail` 等字段，不仅传入 URL 字符串。

## 签名 {#signature}

~~~python
def to_messages(self) -> list[BaseMessage]:
~~~

## 返回值 {#returns}

`list[BaseMessage]`：只包含这条用户消息。
