---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator/name
title: name
kind: attribute
descriptionZh: 组件名称，可显式提供，也可从生成器函数推断。
qualifiedName: langchain_core.runnables.base.RunnableGenerator.name
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L4549
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

组件名称，可显式提供，也可从生成器函数推断。

## 签名 {#signature}

```python
self.name = name or func_for_name.__name__
```
