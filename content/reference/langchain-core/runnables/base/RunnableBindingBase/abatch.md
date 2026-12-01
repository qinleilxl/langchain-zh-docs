---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/abatch
title: abatch
kind: method
descriptionZh: 合并配置和关键字参数，再异步调用底层组件的批处理方法。
qualifiedName: langchain_core.runnables.base.RunnableBindingBase.abatch
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L6043
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

合并配置和关键字参数，再异步调用底层组件的批处理方法。

## 签名 {#signature}

```python
async def abatch(self, inputs: list[Input], config: RunnableConfig | list[RunnableConfig] | None=None, *, return_exceptions: bool=False, **kwargs: Any | None) -> list[Output]:
    ...
```
