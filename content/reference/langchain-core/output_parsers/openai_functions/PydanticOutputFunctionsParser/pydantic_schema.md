---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/openai_functions/PydanticOutputFunctionsParser/pydantic_schema"
title: "pydantic_schema"
kind: "attribute"
descriptionZh: "用于解析输出的 Pydantic 模型或模型映射。"
qualifiedName: "langchain_core.output_parsers.openai_functions.PydanticOutputFunctionsParser.pydantic_schema"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/openai_functions.py#L222"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于解析输出的 Pydantic 模型或模型映射。

如果提供多个模式，则根据函数名选择对应的模式。

## 签名 {#signature}

```python
pydantic_schema: TypeBaseModel | dict[str, TypeBaseModel]
```
