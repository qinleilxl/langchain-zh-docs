---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/rate_limiter
title: rate_limiter
kind: attribute
descriptionZh: 用于限制请求数量的可选速率限制器。
qualifiedName: langchain_core.language_models.chat_models.BaseChatModel.rate_limiter
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L375
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于限制请求数量的可选速率限制器。

## 签名 {#signature}

```python
rate_limiter: BaseRateLimiter | None = Field(default=None, exclude=True)
```
