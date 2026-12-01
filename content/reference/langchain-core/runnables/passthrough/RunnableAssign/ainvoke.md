---
source: https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnableAssign/ainvoke
title: ainvoke
kind: method
descriptionZh: 异步计算映射结果，并将新字段合并到原字典。
qualifiedName: langchain_core.runnables.passthrough.RunnableAssign.ainvoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/passthrough.py#L533
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步计算映射结果，并将新字段合并到原字典。

## 签名 {#signature}

```python
async def ainvoke(self, input: dict[str, Any], config: RunnableConfig | None=None, **kwargs: Any) -> dict[str, Any]:
    ...
```
