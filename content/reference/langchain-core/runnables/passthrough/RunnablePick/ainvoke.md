---
source: https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePick/ainvoke
title: ainvoke
kind: method
descriptionZh: 异步从字典中提取指定键所对应的值。
qualifiedName: langchain_core.runnables.passthrough.RunnablePick.ainvoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/passthrough.py#L779
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步从字典中提取指定键所对应的值。

## 签名 {#signature}

```python
async def ainvoke(self, input: dict[str, Any], config: RunnableConfig | None=None, **kwargs: Any) -> Any:
    ...
```
