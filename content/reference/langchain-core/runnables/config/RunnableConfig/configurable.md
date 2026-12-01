---
source: https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig/configurable
title: configurable
kind: attribute
descriptionZh: 此 `Runnable` 或其子组件中，通过 `configurable_fields` 或 `configurable_alternatives` 标记为可配置的属性在运行时使用的值。
qualifiedName: langchain_core.runnables.config.RunnableConfig.configurable
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L115
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

此 `Runnable` 或其子组件中，通过 `configurable_fields` 或 `configurable_alternatives` 标记为可配置的属性在运行时使用的值。

关于哪些属性可以配置，请查阅 `output_schema`。

## 签名 {#signature}

```python
configurable: dict[str, Any]
```
