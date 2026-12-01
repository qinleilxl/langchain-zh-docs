---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/delete"
title: "delete"
qualifiedName: "langchain_core.vectorstores.in_memory.InMemoryVectorStore.delete"
descriptionZh: "按给定 ID 从内存存储删除记录。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/in_memory.py#L177"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按给定 ID 从内存存储删除记录。

## 签名 {#signature}

```python
def delete(
    self,
    ids: Sequence[str] | None = None,
    **kwargs: Any,
) -> None:
    ...
```

不存在的 ID 会被忽略。`ids` 为 `None` 或为空时不执行删除，也不会清空存储。方法不返回删除状态。
