---
source: https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/input_types
title: input_types
kind: attribute
descriptionZh: 提示模板所需变量的类型映射。
qualifiedName: langchain_core.prompts.base.BasePromptTemplate.input_types
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/base.py#L55
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

提示模板所需变量的类型映射。

未提供时，所有变量都按字符串处理。

## 签名 {#signature}

```python
input_types: builtins.dict[str, Any] = Field(default_factory=dict, exclude=True)
```
