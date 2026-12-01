---
source: https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/optional_variables
title: optional_variables
kind: attribute
descriptionZh: 列出占位符或 `MessagesPlaceholder` 对应的可选变量名。
qualifiedName: langchain_core.prompts.base.BasePromptTemplate.optional_variables
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/base.py#L48
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

列出占位符或 `MessagesPlaceholder` 对应的可选变量名。

这些变量会自动从提示中推断，调用者不必提供。

## 签名 {#signature}

```python
optional_variables: list[str] = Field(default=[])
```
