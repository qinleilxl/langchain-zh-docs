---
source: https://reference.langchain.com/python/langchain-core/runnables/configurable/RunnableConfigurableFields/configurable_fields
title: configurable_fields
kind: method
descriptionZh: 在包装器上增加或更新可以在运行时设置的字段。
qualifiedName: langchain_core.runnables.configurable.RunnableConfigurableFields.configurable_fields
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/configurable.py#L413
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

在包装器上增加或更新可以在运行时设置的字段。

## 签名 {#signature}

```python
def configurable_fields(self, **kwargs: AnyConfigurableField) -> RunnableSerializable[Input, Output]:
    ...
```
