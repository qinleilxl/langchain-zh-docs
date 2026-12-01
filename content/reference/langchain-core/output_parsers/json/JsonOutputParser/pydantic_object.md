---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/json/JsonOutputParser/pydantic_object"
title: "pydantic_object"
kind: "attribute"
descriptionZh: "用于验证的 Pydantic 模型。"
qualifiedName: "langchain_core.output_parsers.json.JsonOutputParser.pydantic_object"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/json.py#L45"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于验证的 Pydantic 模型。

设为 `None` 时不进行验证。

## 签名 {#signature}

```python
pydantic_object: Annotated[type[TBaseModel] | None, SkipValidation()] = None
```

在此解析器中，设置该字段会把 Pydantic 模型生成的 JSON Schema 用于格式说明。需要验证输出并得到模型实例时，请使用 [`PydanticOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/pydantic/PydanticOutputParser)。
