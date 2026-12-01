---
source: https://reference.langchain.com/python/langchain-core/messages/utils/MessageLikeRepresentation
title: MessageLikeRepresentation
kind: alias
descriptionZh: 表示消息在 API 中可以采用的各种数据形式。
qualifiedName: langchain_core.messages.utils.MessageLikeRepresentation
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/utils.py#L596
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

表示消息在 API 中可以采用的各种数据形式。

## 签名 {#signature}

```python
MessageLikeRepresentation = BaseMessage | list[str] | tuple[str, str | list[str | dict[str, Any]]] | str | dict[str, Any]
```
