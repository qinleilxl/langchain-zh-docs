---
source: https://reference.langchain.com/python/langchain-core/runnables/config/var_child_runnable_config
title: var_child_runnable_config
kind: attribute
descriptionZh: 保存当前上下文中子级 Runnable 所继承的配置。
qualifiedName: langchain_core.runnables.config.var_child_runnable_config
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L174
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

保存当前上下文中子级 Runnable 所继承的配置。

## 签名 {#signature}

```python
var_child_runnable_config: ContextVar[RunnableConfig | None] = ContextVar('child_runnable_config', default=None)
```
