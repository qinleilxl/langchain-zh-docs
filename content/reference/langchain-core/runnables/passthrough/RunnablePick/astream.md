---
source: https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePick/astream
title: astream
kind: method
descriptionZh: 从字典输入提取指定键对应的值，并以异步流生成结果。
qualifiedName: langchain_core.runnables.passthrough.RunnablePick.astream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/passthrough.py#L838
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

从字典输入提取指定键对应的值，并以异步流生成结果。

## 签名 {#signature}

```python
async def astream(self, input: dict[str, Any], config: RunnableConfig | None=None, **kwargs: Any) -> AsyncIterator[Any]:
    ...
```
