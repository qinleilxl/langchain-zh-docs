---
source: https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage/usage_metadata
title: usage_metadata
kind: attribute
descriptionZh: 消息的用量元数据（若有），例如 token 数量。
qualifiedName: langchain_core.messages.ai.AIMessage.usage_metadata
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/ai.py#L176
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

消息的用量元数据（若有），例如 token 数量。

这种标准表示在不同模型之间保持一致。

## 签名 {#signature}

```python
usage_metadata: UsageMetadata | None = None
```
