---
source: https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/response_metadata
title: response_metadata
kind: attribute
descriptionZh: 可包含响应头、对数概率、token 数量、模型名称等。
qualifiedName: langchain_core.messages.base.BaseMessage.response_metadata
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/base.py#L113
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

可包含响应头、对数概率、token 数量、模型名称等。

## 签名 {#signature}

```python
response_metadata: dict[Any, Any] = Field(default_factory=dict)
```
