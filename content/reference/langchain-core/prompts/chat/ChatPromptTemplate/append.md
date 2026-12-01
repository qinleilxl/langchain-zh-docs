---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/append
title: append
kind: method
descriptionZh: 将一条消息追加到聊天模板末尾。
qualifiedName: langchain_core.prompts.chat.ChatPromptTemplate.append
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L1266
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将一条消息追加到聊天模板末尾。

## 签名 {#signature}

```python
def append(self, message: MessageLikeRepresentation) -> None: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="message"></span>`message` | `MessageLikeRepresentation` | 是 | 要追加的消息表示。 |
