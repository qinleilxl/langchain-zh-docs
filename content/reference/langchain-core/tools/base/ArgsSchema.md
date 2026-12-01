---
source: https://reference.langchain.com/python/langchain-core/tools/base/ArgsSchema
title: ArgsSchema
kind: alias
descriptionZh: 工具参数模式的类型别名，可以是 Pydantic 模型类或 JSON Schema 字典。
qualifiedName: langchain_core.tools.base.ArgsSchema
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L382
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

它可由 Pydantic v1 或 v2 的模型类（`TypeBaseModel`）或描述参数的 JSON Schema 字典表示。

## 签名 {#signature}

```python
ArgsSchema = TypeBaseModel | dict[str, Any]
```
