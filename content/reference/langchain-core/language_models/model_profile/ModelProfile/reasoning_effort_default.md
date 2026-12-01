---
source: https://reference.langchain.com/python/langchain-core/language_models/model_profile/ModelProfile/reasoning_effort_default
title: reasoning_effort_default
kind: attribute
descriptionZh: 供应商文档记载的默认推理力度档位（如果已知）。
qualifiedName: langchain_core.language_models.model_profile.ModelProfile.reasoning_effort_default
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/model_profile.py#L101
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

供应商文档记载的默认推理力度档位（如果已知）。

未记录默认档位时，此字段缺失。仅当 `reasoning_effort_levels` 非空时才有意义，默认值不一定属于该列表。有些模型默认采用无法配置、且与任一显式档位都不同的行为。

## 签名 {#signature}

```python
reasoning_effort_default: str
```
