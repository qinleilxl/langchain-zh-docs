---
source: https://reference.langchain.com/python/langchain-core/prompts/string/DEFAULT_VALIDATOR_MAPPING
title: DEFAULT_VALIDATOR_MAPPING
kind: attribute
descriptionZh: 将模板格式映射到其验证函数，包含 f-string 和 Jinja2。
qualifiedName: langchain_core.prompts.string.DEFAULT_VALIDATOR_MAPPING
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/string.py#L216
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将模板格式映射到其验证函数，包含 f-string 和 Jinja2。

## 签名 {#signature}

```python
DEFAULT_VALIDATOR_MAPPING: dict[str, Callable[[str, list[str]], None]] = {'f-string': formatter.validate_input_variables, 'jinja2': validate_jinja2}
```
