---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/MessagesPlaceholder/optional
title: optional
kind: attribute
descriptionZh: 在调用 `format_messages` 时是否可以省略此变量。
qualifiedName: langchain_core.prompts.chat.MessagesPlaceholder.optional
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L130
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

在调用 `format_messages` 时是否可以省略此变量。

若为 `True`，可不传参数调用 `format_messages`，此时返回空列表。

若为 `False`，必须传入名为 `variable_name` 的参数，即使其值是空列表。

## 签名 {#signature}

```python
optional: bool = False
```
