---
source: https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/model_config
title: model_config
kind: attribute
descriptionZh: Pydantic 配置，允许字段使用任意类型。
qualifiedName: langchain_core.tools.base.BaseTool.model_config
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L594
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

此字段使用 Pydantic 的 `ConfigDict` 配置基类，令模型字段可以使用任意类型。

## 签名 {#signature}

```python
model_config = ConfigDict(arbitrary_types_allowed=True)
```
