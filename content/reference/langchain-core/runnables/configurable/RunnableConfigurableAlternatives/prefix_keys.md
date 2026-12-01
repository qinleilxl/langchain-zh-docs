---
source: https://reference.langchain.com/python/langchain-core/runnables/configurable/RunnableConfigurableAlternatives/prefix_keys
title: prefix_keys
kind: attribute
descriptionZh: 是否为每个备选项的可配置字段添加形如 `<which.id>==<alternative_key>` 的命名空间前缀。
qualifiedName: langchain_core.runnables.configurable.RunnableConfigurableAlternatives.prefix_keys
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/configurable.py#L543
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

是否为每个备选项的可配置字段添加形如 `<which.id>==<alternative_key>` 的命名空间前缀。例如，备选项 `"gpt3"` 的 `"temperature"` 键会变为 `"model==gpt3/temperature"`。

## 签名 {#signature}

```python
prefix_keys: bool
```
