---
source: https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/args_schema
title: args_schema
kind: attribute
descriptionZh: 用于校验和解析工具输入参数的模式。
qualifiedName: langchain_core.tools.base.BaseTool.args_schema
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L484
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于校验和解析工具输入参数的 Pydantic 模型类或模式。

参数模式可采用以下形式：

- `pydantic.BaseModel` 的子类。
- 在 Pydantic 2 中使用 v1 命名空间时，可传入 `pydantic.v1.BaseModel` 的子类。
- JSON Schema 字典。

## 签名 {#signature}

```python
args_schema: Annotated[ArgsSchema | None, SkipValidation()] = Field(default=None, description='The tool schema.')
```
