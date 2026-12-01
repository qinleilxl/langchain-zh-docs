---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/astream
title: astream
kind: method
descriptionZh: 合并配置和关键字参数，再异步生成底层组件的流式输出。
qualifiedName: langchain_core.runnables.base.RunnableBindingBase.astream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L6184
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

合并配置和关键字参数，再异步生成底层组件的流式输出。

## 签名 {#signature}

```python
async def astream(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any | None) -> AsyncIterator[Output]:
    ...
```
