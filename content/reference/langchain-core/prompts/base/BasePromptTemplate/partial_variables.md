---
source: https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/partial_variables
title: partial_variables
kind: attribute
descriptionZh: 模板中已预先填充的变量字典。
qualifiedName: langchain_core.prompts.base.BasePromptTemplate.partial_variables
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/base.py#L67
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

模板中已预先填充的变量字典。

预填变量会提前填入模板，因此不必在每次调用提示时传入。

## 签名 {#signature}

```python
partial_variables: Mapping[str, Any] = Field(default_factory=dict)
```
