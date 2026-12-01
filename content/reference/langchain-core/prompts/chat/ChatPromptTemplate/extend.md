---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/extend
title: extend
kind: method
descriptionZh: 将一组消息追加到聊天模板。
qualifiedName: langchain_core.prompts.chat.ChatPromptTemplate.extend
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L1274
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将一组消息追加到聊天模板。

## 签名 {#signature}

```python
def extend(self, messages: Sequence[MessageLikeRepresentation]) -> None: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="messages"></span>`messages` | `Sequence[MessageLikeRepresentation]` | 是 | 要追加的消息表示序列。 |
