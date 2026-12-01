---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/adelete"
title: "adelete"
qualifiedName: "langchain_core.vectorstores.in_memory.InMemoryVectorStore.adelete"
descriptionZh: "异步接口：按给定 ID 从内存存储删除记录。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/in_memory.py#L183"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步接口：按给定 ID 从内存存储删除记录。

## 签名 {#signature}

```python
async def adelete(
    self,
    ids: Sequence[str] | None = None,
    **kwargs: Any,
) -> None:
    ...
```

此方法调用同步的 `delete()`；`ids` 为 `None` 或为空时不执行删除，也不会清空存储。方法不返回删除状态。
