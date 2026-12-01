---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel/astream
title: astream
kind: method
descriptionZh: 异步传入单个输入，流式生成各分支的输出片段。
qualifiedName: langchain_core.runnables.base.RunnableParallel.astream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L4400
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步传入单个输入，流式生成各分支的输出片段。

## 签名 {#signature}

```python
async def astream(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any | None) -> AsyncIterator[dict[str, Any]]:
    ...
```
