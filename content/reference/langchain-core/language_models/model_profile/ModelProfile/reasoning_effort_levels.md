---
source: https://reference.langchain.com/python/langchain-core/language_models/model_profile/ModelProfile/reasoning_effort_levels
title: reasoning_effort_levels
kind: attribute
descriptionZh: 支持的推理力度档位，例如 `['low', 'medium', 'high']`。
qualifiedName: langchain_core.language_models.model_profile.ModelProfile.reasoning_effort_levels
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/model_profile.py#L94
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

支持的推理力度档位，例如 `['low', 'medium', 'high']`。

如果模型不支持配置推理力度，则此字段缺失或为空。仅当 `reasoning_output` 为 `True` 时才有意义。

## 签名 {#signature}

```python
reasoning_effort_levels: list[str]
```
