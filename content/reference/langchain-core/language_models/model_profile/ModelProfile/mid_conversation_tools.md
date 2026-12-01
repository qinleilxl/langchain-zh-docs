---
source: https://reference.langchain.com/python/langchain-core/language_models/model_profile/ModelProfile/mid_conversation_tools
title: mid_conversation_tools
kind: attribute
descriptionZh: 是否可以在对话进行中添加工具。
qualifiedName: langchain_core.language_models.model_profile.ModelProfile.mid_conversation_tools
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/model_profile.py#L146
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

是否可以在对话进行中添加工具。

工具通过一条消息添加，而不是写入请求的工具列表，因此它之前的提示前缀不变。启用此功能意味着也支持 `mid_conversation_system_messages`。

具体的消息格式由供应商决定。启用此功能的供应商均可接受完整的工具定义，其中有些还允许引用请求中已有的工具，或者移除工具。

## 签名 {#signature}

```python
mid_conversation_tools: bool
```
