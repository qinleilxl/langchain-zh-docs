---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/asyncio_accepts_context
title: asyncio_accepts_context
kind: function
descriptionZh: 检查 `asyncio.create_task` 是否接收 `context` 参数。
qualifiedName: langchain_core.runnables.utils.asyncio_accepts_context
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L131
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

检查 `asyncio.create_task` 是否接收 `context` 参数。

## 签名 {#signature}

```python
def asyncio_accepts_context() -> bool:
    ...
```

## 返回值 {#returns}

`bool`

如果 `asyncio.create_task` 接收 `context` 参数，则返回 `True`；否则返回 `False`。
