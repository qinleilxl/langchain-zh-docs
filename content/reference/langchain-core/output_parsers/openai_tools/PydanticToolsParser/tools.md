---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/PydanticToolsParser/tools"
title: "tools"
kind: "attribute"
descriptionZh: "用于验证工具调用参数的 Pydantic 模型列表。"
qualifiedName: "langchain_core.output_parsers.openai_tools.PydanticToolsParser.tools"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/openai_tools.py#L313"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于验证工具调用参数的 Pydantic 模型列表。

## 签名 {#signature}

```python
tools: Annotated[list[TypeBaseModel], SkipValidation()]
```
