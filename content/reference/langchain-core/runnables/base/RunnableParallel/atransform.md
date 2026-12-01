---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel/atransform
title: atransform
kind: method
descriptionZh: 将异步输入迭代器分发给各分支，流式生成带分支名称的输出片段。
qualifiedName: langchain_core.runnables.base.RunnableParallel.atransform
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L4388
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将异步输入迭代器分发给各分支，流式生成带分支名称的输出片段。

## 签名 {#signature}

```python
async def atransform(self, input: AsyncIterator[Input], config: RunnableConfig | None=None, **kwargs: Any) -> AsyncIterator[dict[str, Any]]:
    ...
```
