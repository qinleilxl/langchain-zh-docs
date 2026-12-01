---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/config_factories
title: config_factories
kind: attribute
descriptionZh: 要绑定到底层 `Runnable` 的配置工厂。
qualifiedName: langchain_core.runnables.base.RunnableBindingBase.config_factories
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L5863
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

要绑定到底层 `Runnable` 的配置工厂。

## 签名 {#signature}

```python
config_factories: list[Callable[[RunnableConfig], RunnableConfig]] = Field(default_factory=list)
```
