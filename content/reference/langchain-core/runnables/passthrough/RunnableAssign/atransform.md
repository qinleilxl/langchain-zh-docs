---
source: https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnableAssign/atransform
title: atransform
kind: method
descriptionZh: 异步转换输入流，将原有字段与映射器生成的字段一起传出。
qualifiedName: langchain_core.runnables.passthrough.RunnableAssign.atransform
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/passthrough.py#L644
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步转换输入流，将原有字段与映射器生成的字段一起传出。

## 签名 {#signature}

```python
async def atransform(self, input: AsyncIterator[dict[str, Any]], config: RunnableConfig | None=None, **kwargs: Any) -> AsyncIterator[dict[str, Any]]:
    ...
```
