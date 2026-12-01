---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda/func
title: func
kind: attribute
descriptionZh: 保存用于同步调用的可调用对象（如果已配置）。
qualifiedName: langchain_core.runnables.base.RunnableLambda.func
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L4959
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

保存用于同步调用的可调用对象（如果已配置）。

## 签名 {#signature}

```python
self.func = cast('Callable[[Input], Output]', func)
```
