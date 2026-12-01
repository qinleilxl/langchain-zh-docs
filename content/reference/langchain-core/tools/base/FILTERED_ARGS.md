---
source: https://reference.langchain.com/python/langchain-core/tools/base/FILTERED_ARGS
title: FILTERED_ARGS
kind: attribute
descriptionZh: 从函数签名推断工具模式时默认排除的参数名称。
qualifiedName: langchain_core.tools.base.FILTERED_ARGS
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L75
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

推断工具输入参数模式时，默认排除 `run_manager` 和 `callbacks`。要排除其他参数，可给 [`create_schema_from_function()`](https://reference.langchain.com/python/langchain-core/tools/base/create_schema_from_function) 传入 `filter_args`。

## 签名 {#signature}

```python
FILTERED_ARGS = ('run_manager', 'callbacks')
```
