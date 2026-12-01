---
source: https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/custom_get_token_ids
title: custom_get_token_ids
kind: attribute
descriptionZh: 用于统计 token 数的可选编码器。
qualifiedName: langchain_core.language_models.base.BaseLanguageModel.custom_get_token_ids
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/base.py#L213
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于统计 token 数的可选编码器。

## 签名 {#signature}

```python
custom_get_token_ids: Callable[[str], list[int]] | None = Field(default=None, exclude=True)
```
