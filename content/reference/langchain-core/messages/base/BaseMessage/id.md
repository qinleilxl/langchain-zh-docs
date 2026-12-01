---
source: https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/id
title: id
kind: attribute
descriptionZh: 消息的可选唯一标识符。
qualifiedName: langchain_core.messages.base.BaseMessage.id
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/base.py#L134
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

消息的可选唯一标识符。

最好由创建消息的提供商或模型设置。

## 签名 {#signature}

```python
id: str | None = Field(default=None, coerce_numbers_to_str=True)
```
