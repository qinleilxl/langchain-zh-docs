---
source: https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/additional_kwargs
title: additional_kwargs
kind: attribute
descriptionZh: 保留给与该消息相关的其他负载数据。
qualifiedName: langchain_core.messages.base.BaseMessage.additional_kwargs
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/base.py#L105
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

保留给与该消息相关的其他负载数据。

例如，AI 消息可能记录按模型提供商格式编码的工具调用。

## 签名 {#signature}

```python
additional_kwargs: dict[Any, Any] = Field(default_factory=dict)
```
