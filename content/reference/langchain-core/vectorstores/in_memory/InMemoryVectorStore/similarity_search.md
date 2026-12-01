---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/similarity_search"
title: "similarity_search"
qualifiedName: "langchain_core.vectorstores.in_memory.InMemoryVectorStore.similarity_search"
descriptionZh: "按文本查询返回最相似的文档，不附带分数。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/in_memory.py#L403"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按文本查询返回最相似的文档，不附带分数。

## 签名 {#signature}

```python
def similarity_search(
    self,
    query: str,
    k: int = 4,
    **kwargs: Any,
) -> list[Document]:
    ...
```

最多返回 `k` 个文档。可通过 `filter` 在搜索前筛选文档。
