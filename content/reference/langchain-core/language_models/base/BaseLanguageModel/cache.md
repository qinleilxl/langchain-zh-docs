---
source: https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/cache
title: cache
kind: attribute
descriptionZh: 是否缓存响应。
qualifiedName: langchain_core.language_models.base.BaseLanguageModel.cache
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/base.py#L190
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

是否缓存响应。

* 设为 `True` 时，使用全局缓存。
* 设为 `False` 时，不使用缓存。
* 设为 `None` 时，如果已设置全局缓存则使用它，否则不使用缓存。
* 如果传入 `BaseCache` 实例，则使用该缓存。

目前模型的流式方法不支持缓存。

## 签名 {#signature}

```python
cache: BaseCache | bool | None = Field(default=None, exclude=True)
```
