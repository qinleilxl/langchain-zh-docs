---
source: https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePick/atransform
title: atransform
kind: method
descriptionZh: 遍历异步输入流，从其中的字典提取指定键。
qualifiedName: langchain_core.runnables.passthrough.RunnablePick.atransform
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/passthrough.py#L817
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

遍历异步输入流，从其中的字典提取指定键。

## 签名 {#signature}

```python
async def atransform(self, input: AsyncIterator[dict[str, Any]], config: RunnableConfig | None=None, **kwargs: Any) -> AsyncIterator[Any]:
    ...
```
