---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/MessageLikeRepresentation
title: MessageLikeRepresentation
kind: alias
descriptionZh: 聊天提示接受的消息表示类型，包括消息或模板对象、二元组、字符串及字典。
qualifiedName: langchain_core.prompts.chat.MessageLikeRepresentation
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L787
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

聊天提示接受的消息表示类型，包括消息或模板对象、二元组、字符串及字典。

## 签名 {#signature}

```python
MessageLikeRepresentation = MessageLike | tuple[str | type, str | Sequence[dict[str, Any]] | Sequence[object]] | str | dict[str, Any]
```
