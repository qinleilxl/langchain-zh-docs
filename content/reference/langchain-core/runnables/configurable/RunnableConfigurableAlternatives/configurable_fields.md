---
source: https://reference.langchain.com/python/langchain-core/runnables/configurable/RunnableConfigurableAlternatives/configurable_fields
title: configurable_fields
kind: method
descriptionZh: 在可切换备选组件的包装器上添加可配置字段。
qualifiedName: langchain_core.runnables.configurable.RunnableConfigurableAlternatives.configurable_fields
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/configurable.py#L599
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

在可切换备选组件的包装器上添加可配置字段。

## 签名 {#signature}

```python
def configurable_fields(self, **kwargs: AnyConfigurableField) -> RunnableSerializable[Input, Output]:
    ...
```
