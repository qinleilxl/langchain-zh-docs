---
source: https://reference.langchain.com/python/langchain-core/messages/ai/InputTokenDetails/cache_read
title: cache_read
kind: attribute
descriptionZh: 命中缓存的输入 token 数量。
qualifiedName: langchain_core.messages.ai.InputTokenDetails.cache_read
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/ai.py#L66
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

命中缓存的输入 token 数量。

命中后会从缓存中读取这些 token。更准确地说，读取的是以这些 token 为输入时的模型状态。

## 签名 {#signature}

```python
cache_read: int
```
