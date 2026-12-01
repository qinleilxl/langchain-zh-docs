---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/pydantic/PydanticOutputParser/pydantic_object"
title: "pydantic_object"
kind: "attribute"
descriptionZh: "用于解析并验证输出的 Pydantic 模型。"
qualifiedName: "langchain_core.output_parsers.pydantic.PydanticOutputParser.pydantic_object"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/pydantic.py#L22"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于解析并验证输出的 Pydantic 模型。

## 签名 {#signature}

```python
pydantic_object: Annotated[type[TBaseModel], SkipValidation()]
```
