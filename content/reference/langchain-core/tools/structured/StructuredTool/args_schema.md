---
source: https://reference.langchain.com/python/langchain-core/tools/structured/StructuredTool/args_schema
title: args_schema
kind: attribute
descriptionZh: 结构化工具必需的输入参数模式。
qualifiedName: langchain_core.tools.structured.StructuredTool.args_schema
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/structured.py#L98
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

工具输入参数的模式。

## 签名 {#signature}

```python
args_schema: Annotated[ArgsSchema, SkipValidation(), _JsonSchemaFallback] = Field(..., description='The tool schema.')
```
