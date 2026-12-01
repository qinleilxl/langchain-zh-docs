---
source: https://reference.langchain.com/python/langchain-core/prompts/string/DEFAULT_FORMATTER_MAPPING
title: DEFAULT_FORMATTER_MAPPING
kind: attribute
descriptionZh: 将支持的模板格式映射到对应的格式化函数。
qualifiedName: langchain_core.prompts.string.DEFAULT_FORMATTER_MAPPING
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/string.py#L210
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将支持的模板格式映射到对应的格式化函数。

## 签名 {#signature}

```python
DEFAULT_FORMATTER_MAPPING: dict[str, Callable[..., str]] = {'f-string': formatter.format, 'mustache': mustache_formatter, 'jinja2': jinja2_formatter}
```
