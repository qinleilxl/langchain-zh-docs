---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/json/TBaseModel"
title: "TBaseModel"
kind: "attribute"
descriptionZh: "以 Pydantic 基类为上界的模型类型变量。"
qualifiedName: "langchain_core.output_parsers.json.TBaseModel"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/json.py#L29"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

以 Pydantic 基类为上界的模型类型变量。

## 签名 {#signature}

```python
TBaseModel = TypeVar('TBaseModel', bound=PydanticBaseModel)
```
