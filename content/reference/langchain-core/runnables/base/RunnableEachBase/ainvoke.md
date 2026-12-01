---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEachBase/ainvoke
title: ainvoke
kind: method
descriptionZh: 将输入交给底层组件的异步批处理方法，并返回结果列表。
qualifiedName: langchain_core.runnables.base.RunnableEachBase.ainvoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L5686
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将输入交给底层组件的异步批处理方法，并返回结果列表。

## 签名 {#signature}

```python
async def ainvoke(self, input: Sequence[Input], config: RunnableConfig | None=None, **kwargs: Any) -> list[Output]:
    ...
```
