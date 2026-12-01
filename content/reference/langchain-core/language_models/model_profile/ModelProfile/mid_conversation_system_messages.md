---
source: https://reference.langchain.com/python/langchain-core/language_models/model_profile/ModelProfile/mid_conversation_system_messages
title: mid_conversation_system_messages
kind: attribute
descriptionZh: 是否在对话首轮之后按原位置发送 `SystemMessage`。
qualifiedName: langchain_core.language_models.model_profile.ModelProfile.mid_conversation_system_messages
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/model_profile.py#L139
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

是否在对话首轮之后按原位置发送 `SystemMessage`。

若此字段缺失或为 `False`，聊天模型可能会将该消息移到对话开头的系统提示中。

## 签名 {#signature}

```python
mid_conversation_system_messages: bool
```
