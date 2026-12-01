---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/format_messages
title: format_messages
kind: method
descriptionZh: 使用关键字参数格式化出一组消息。
qualifiedName: langchain_core.prompts.chat.BaseChatPromptTemplate.format_messages
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L750
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

使用关键字参数格式化出一组消息。

## 签名 {#signature}

```python
def format_messages(self, **kwargs: Any) -> list[BaseMessage]: ...
```

## 返回值 {#returns}

`list[BaseMessage]`

`BaseMessage` 对象列表。
