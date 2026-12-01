---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator/ainvoke
title: ainvoke
kind: method
descriptionZh: 消费全部异步输出片段，用加法合并为单个结果。
qualifiedName: langchain_core.runnables.base.RunnableGenerator.ainvoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L4712
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

消费全部异步输出片段，用加法合并为单个结果。

## 签名 {#signature}

```python
async def ainvoke(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any) -> Output:
    ...
```
