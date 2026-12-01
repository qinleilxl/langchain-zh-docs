---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue/to_messages"
title: "to_messages"
qualifiedName: "langchain_core.prompt_values.PromptValue.to_messages"
descriptionZh: "将提示值转换为消息列表。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompt_values.py#L49"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将提示值转换为消息列表。

抽象方法，由具体子类实现，供聊天模型使用。

## 签名 {#signature}

~~~python
@abstractmethod
def to_messages(self) -> list[BaseMessage]:
~~~

## 返回值 {#returns}

`list[BaseMessage]`：表示提示的消息列表。
